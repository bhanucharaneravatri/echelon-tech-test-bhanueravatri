const { ethers } = require('ethers');

// Custom JSON serializer to handle BigInt
const serializeResponse = (obj) => {
  return JSON.parse(JSON.stringify(obj, (key, value) =>
    typeof value === 'bigint' ? value.toString() : value
  ));
};

// ERC-20 Token ABI (basic functions for testing)
const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)"
];

// Example: USDC token contract address on Ethereum mainnet
const USDC_CONTRACT = "0xA0b86a33E6411F1e6b8c8f2E5A0B4A6B0e6b7f8d"; // Example address
// Alternative: Use a well-known contract like DAI on mainnet: 0x6B175474E89094C44Da98b954EedeAC495271d0F

// Ethereum mainnet RPC URL (using public endpoint)
const ETHEREUM_RPC = "https://ethereum-rpc.publicnode.com";

// bhanueravatri_Test API endpoint
const bhanueravatriTest = async (req, res) => {
  try {
    console.log("🚀 Starting bhanueravatri_Test API...");
    
    // Initialize provider
    const provider = new ethers.JsonRpcProvider(ETHEREUM_RPC);
    
    // Test 1: Get latest block number
    console.log("📊 Fetching latest block information...");
    const blockNumber = await provider.getBlockNumber();
    const block = await provider.getBlock(blockNumber);
    
    console.log(`Latest Block Number: ${blockNumber}`);
    console.log(`Block Hash: ${block.hash}`);
    console.log(`Block Timestamp: ${new Date(block.timestamp * 1000).toISOString()}`);
    
    // Test 2: Interact with a public smart contract (DAI token)
    // Using DAI token contract address on Ethereum mainnet
    const DAI_CONTRACT = "0x6B175474E89094C44Da98b954EedeAC495271d0F";
    const contract = new ethers.Contract(DAI_CONTRACT, ERC20_ABI, provider);
    
    console.log("💰 Fetching DAI token information...");
    
    const [name, symbol, decimals, totalSupply] = await Promise.all([
      contract.name(),
      contract.symbol(),
      contract.decimals(),
      contract.totalSupply()
    ]);
    
    // Format total supply
    const formattedSupply = ethers.formatUnits(totalSupply, decimals);
    const totalSupplyString = totalSupply.toString();
    
    console.log(`Token Name: ${name}`);
    console.log(`Token Symbol: ${symbol}`);
    console.log(`Token Decimals: ${decimals}`);
    console.log(`Total Supply: ${formattedSupply} ${symbol}`);
    
    // Test 3: Get balance of a well-known address (Vitalik's address)
    const vitalikAddress = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
    console.log("🔍 Checking DAI balance for Vitalik's address...");
    
    const balance = await contract.balanceOf(vitalikAddress);
    const formattedBalance = ethers.formatUnits(balance, decimals);
    const balanceString = balance.toString();
    
    console.log(`Vitalik's DAI Balance: ${formattedBalance} ${symbol}`);
    
    // Test 4: Get ETH balance of the same address
    console.log("💎 Checking ETH balance for Vitalik's address...");
    const ethBalance = await provider.getBalance(vitalikAddress);
    const formattedEthBalance = ethers.formatEther(ethBalance);
    
    console.log(`Vitalik's ETH Balance: ${formattedEthBalance} ETH`);
    
    // Prepare response data
    const responseData = {
      success: true,
      message: "Smart contract integration test completed successfully",
      data: {
        blockchain: {
          network: "Ethereum Mainnet",
          latestBlock: blockNumber,
          blockHash: block.hash,
          blockTimestamp: new Date(block.timestamp * 1000).toISOString()
        },
        tokenInfo: {
          address: DAI_CONTRACT,
          name: name,
          symbol: symbol,
          decimals: decimals,
          totalSupply: formattedSupply,
          totalSupplyRaw: totalSupplyString
        },
        addressBalances: {
          address: vitalikAddress,
          ethBalance: formattedEthBalance,
          tokenBalance: formattedBalance,
          tokenBalanceRaw: balanceString,
          tokenSymbol: symbol
        }
      },
      timestamp: new Date().toISOString(),
      apiEndpoint: "bhanueravatri_Test"
    };
    
    console.log("✅ bhanueravatri_Test API completed successfully!");
    
    // Serialize the response to handle BigInt values
    const serializedResponse = serializeResponse(responseData);
    console.log("📋 Full Response:", JSON.stringify(serializedResponse, null, 2));
    
    res.status(200).json(serializedResponse);
    
  } catch (error) {
    console.error("❌ Error in bhanueravatri_Test API:", error.message);
    
    const errorResponse = {
      success: false,
      message: "Smart contract integration test failed",
      error: error.message,
      timestamp: new Date().toISOString(),
      apiEndpoint: "bhanueravatri_Test"
    };
    
    const serializedErrorResponse = serializeResponse(errorResponse);
    console.log("📋 Error Response:", JSON.stringify(serializedErrorResponse, null, 2));
    
    res.status(500).json(serializedErrorResponse);
  }
};

module.exports = {
  bhanueravatriTest
};
