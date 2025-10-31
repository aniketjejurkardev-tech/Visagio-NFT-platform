const { ethers } = require("hardhat");

async function main() {
  const [buyer, seller] = await ethers.getSigners();
  const marketplace = await ethers.getContract("VisagioCore");
  const visagioCoin = await ethers.getContract("VisagioCoin");

  const tokenId = 1;

  // Get sale price
  const sale = await marketplace.sales(tokenId);
  const price = sale.price;

  console.log(`Buying token ${tokenId} for ${ethers.utils.formatUnits(price, 18)} VGS`);

  // Approve marketplace to spend buyer's VGS
  const approveTx = await visagioCoin.connect(buyer).approve(marketplace.address, price);
  await approveTx.wait();

  // Buy NFT
  const buyTx = await marketplace.connect(buyer).buyNFT(tokenId);
  await buyTx.wait();

  console.log(`✅ Token ${tokenId} bought successfully by ${buyer.address}!`);
}
main().catch(console.error);
