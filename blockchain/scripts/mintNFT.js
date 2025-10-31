const { ethers } = require("hardhat");

async function main() {
  const accounts = await ethers.getSigners();
  const user = accounts[1]; // Using a different account, not deployer
  console.log("User address:", user.address);

  // Connect to deployed contracts
  const visagoCoin = await ethers.getContract("VisagoCoin");
  const marketplace = await ethers.getContract("VisagoCore");

  // Get mintPrice from contract
  const mintPrice = await marketplace.mintPrice();
  console.log("Mint price in VGS:", ethers.utils.formatUnits(mintPrice, 18));

  // Approve marketplace to spend user's VGS tokens
  const approveTx = await visagoCoin.connect(user).approve(marketplace.address, mintPrice);
  await approveTx.wait();
  console.log(`✅ Approved marketplace to spend ${ethers.utils.formatUnits(mintPrice, 18)} VGS`);

  // Dummy URI for minting NFT
  const dummyURI = "ipfs://QmDummyExample123456789abcdef";

  // Mint NFT
  const mintTx = await marketplace.connect(user).mintNFT(dummyURI);
  const receipt = await mintTx.wait();

  // Get the new tokenId from the Transfer event
  const tokenId = receipt.events?.find(x => x.event === "Transfer")?.args.tokenId;
  console.log(`🎨 NFT minted successfully! Token ID: ${tokenId.toString()}`);

  // Check remaining VGS balance
  const balance = await visagoCoin.balanceOf(user.address);
  console.log("💰 User remaining VGS balance:", ethers.utils.formatUnits(balance, 18));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
