const hre = require("hardhat");
const { ethers } = hre;

async function main() {
  const [user, deployer] = await ethers.getSigners();
  console.log("Deployer address:", deployer.address);

  // Get deployed VisagoCoin contract
  const visagoCoin = await hre.ethers.getContract("VisagoCoin", deployer);

  // Get deployer's token balance
  const balance = await visagoCoin.balanceOf(deployer.address);
  const totalSupply = await visagoCoin.totalSupply();
  console.log("Deployer VisagoCoin balance:", ethers.utils.formatEther(balance));
  console.log("Total supply: ", totalSupply.toString());
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
