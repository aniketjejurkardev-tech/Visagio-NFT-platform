const { ethers } = require("hardhat");

async function main() {
  const [owner, buyer] = await ethers.getSigners();
  const marketplace = await ethers.getContract("VisagoCore");
  const visagoCoin = await ethers.getContract("VisagoCoin");

  const tokenId = 1;
  const offerPrice = ethers.utils.parseUnits("12", 18); // 15 VGS tokens

  console.log(`Making offer on token ${tokenId} for ${ethers.utils.formatUnits(offerPrice, 18)} VGS`);

  // Approve marketplace to spend tokens
  const approveTx = await visagoCoin.connect(buyer).approve(marketplace.address, offerPrice);
  await approveTx.wait();

  // Make offer
  const tx = await marketplace.connect(buyer).makeOffer(tokenId, offerPrice);
  await tx.wait();

  console.log("✅ Offer placed successfully!");
}
main().catch(console.error);
