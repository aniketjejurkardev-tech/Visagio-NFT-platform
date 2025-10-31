const { ethers } = require("hardhat");

async function main() {
  const [user, seller] = await ethers.getSigners();
  const marketplace = await ethers.getContract("VisagoCore");

  const tokenId = 1;
  const price = ethers.utils.parseUnits("15", 18); // 10 VGS tokens

  console.log(`Listing token ${tokenId} for sale at ${ethers.utils.formatUnits(price, 18)} VGS`);
  const tx = await marketplace.connect(seller).listForSale(tokenId, price);
  await tx.wait();

  console.log("✅ Token listed for sale successfully!");
}
main().catch(console.error);
