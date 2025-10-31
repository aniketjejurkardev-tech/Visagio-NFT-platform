const { ethers } = require("hardhat");

async function main() {
  const tokenId = 1; // 🔢 Change this to the token ID you want to inspect

  // Connect to deployed contract
  const marketplace = await ethers.getContract("VisagoCore");

  console.log(`\n📜 Fetching info for Token ID: ${tokenId}...\n`);

  // 1️⃣ Get token owner
  const owner = await marketplace.ownerOf(tokenId);
  console.log(`👤 Owner: ${owner}`);

  // 2️⃣ Get token URI (NFT metadata)
  const tokenURI = await marketplace.tokenURI(tokenId);
  console.log(`🔗 Token URI: ${tokenURI}`);

  // 3️⃣ Get trade history
  const history = await marketplace.getTradeHistory(tokenId);
  console.log(`📈 Trade History (${history.length} record(s)):\n`);

  for (let trade of history) {
    console.log(`  🧾 Trade ID: ${trade.tradeId.toString()}`);
    console.log(`     Seller: ${trade.seller}`);
    console.log(`     Buyer: ${trade.buyer}`);
    console.log(`     Price: ${ethers.utils.formatUnits(trade.price, 18)} VGS`);
    console.log(`     Timestamp: ${new Date(trade.timestamp * 1000).toLocaleString()}`);
    console.log("----------------------------------------------------");
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
