const { ethers } = require("hardhat");

async function main() {
  const [seller] = await ethers.getSigners();
  const marketplace = await ethers.getContract("VisagioCore");

  const tokenId = 1;
  const offerIndex = 0; // First offer

  console.log(`Accepting offer ${offerIndex} for token ${tokenId}`);
  const tx = await marketplace.connect(seller).acceptOffer(tokenId, offerIndex);
  await tx.wait();

  console.log("✅ Offer accepted successfully!");
}
main().catch(console.error);
