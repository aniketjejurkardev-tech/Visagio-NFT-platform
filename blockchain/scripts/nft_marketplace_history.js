const { ethers } = require("hardhat");

async function main() {
  const marketplace = await ethers.getContract("VisagoCore");

  console.log("🔍 Marketplace Overview\n");

  const totalTokens = await marketplace.getCurrentTokenId();
  console.log(`Total NFTs Minted: ${totalTokens.toString()}\n`);

  let listedCount = 0;
  let tradedCount = 0;
  let offerCount = 0;

  // Loop through all tokens
  for (let tokenId = 1; tokenId <= totalTokens; tokenId++) {
    console.log(`=============================`);
    console.log(`🎨 Token ID: ${tokenId}`);

    // --- Sale Info ---
    const sale = await marketplace.sales(tokenId);
    if (sale.isForSale) {
      listedCount++;
      console.log(`🟢 Listed for Sale`);
      console.log(`   Seller: ${sale.seller}`);
      console.log(`   Price: ${ethers.utils.formatUnits(sale.price, 18)} VGS`);
    } else {
      console.log(`🔴 Not listed for sale`);
    }

    // --- Trade History ---
    const trades = await marketplace.getTradeHistory(tokenId);
    if (trades.length > 0) {
      tradedCount += trades.length;
      console.log(`📜 Trade History (${trades.length} trades):`);
      for (let i = 0; i < trades.length; i++) {
        const trade = trades[i];
        console.log(`   #${i + 1}`);
        console.log(`     Seller: ${trade.seller}`);
        console.log(`     Buyer:  ${trade.buyer}`);
        console.log(`     Price:  ${ethers.utils.formatUnits(trade.price, 18)} VGS`);
        console.log(`     Time:   ${new Date(trade.timestamp * 1000).toLocaleString()}`);
      }
    } else {
      console.log(`📭 No trades yet for this token.`);
    }

    // --- Offers ---
    const offers = await marketplace.getOffers(tokenId); // assume a getter like getOffers(uint256)
    if (offers.length > 0) {
      offerCount += offers.length;
      console.log(`💰 Offers (${offers.length} offers):`);
      for (let j = 0; j < offers.length; j++) {
        const offer = offers[j];
        console.log(`   #${j + 1}`);
        console.log(`     Offeror: ${offer.offeror}`);
        console.log(`     Amount:  ${ethers.utils.formatUnits(offer.amount, 18)} VGS`);
        console.log(`     Time:    ${new Date(offer.timestamp * 1000).toLocaleString()}`);
      }
    } else {
      console.log(`🕳️ No offers yet for this token.`);
    }

    console.log(`=============================\n`);
  }

  console.log(`✅ Total Listed NFTs: ${listedCount}`);
  console.log(`🪙 Total Trades Recorded: ${tradedCount}`);
  console.log(`💵 Total Offers Made: ${offerCount}`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
