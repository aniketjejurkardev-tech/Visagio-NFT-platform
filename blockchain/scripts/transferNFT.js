const { ethers } = require("hardhat");

async function main() {
  const [user2, deployer] = await ethers.getSigners();
  const marketplace = await ethers.getContract("VisagoCore");

  const tokenId = 1; // NFT to transfer

  console.log(`Transferring token ${tokenId} from ${user2.address} to ${deployer.address}`);
  const tx = await marketplace.connect(user2).transferNFT(deployer.address, tokenId);
  await tx.wait();

  console.log(`✅ Token ${tokenId} transferred successfully!`);
}
main().catch(console.error);
