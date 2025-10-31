const { ethers } = require("hardhat");

async function main() {
  //   const [deployer] = await ethers.getSigners();
  const accounts = await ethers.getSigners();
  deployer = accounts[0];
  console.log(deployer.address);
  const visagoCoin = await ethers.getContract("VisagoCoin", deployer);
  const visagoCore = await ethers.getContract("VisagoCore", deployer);
  //deployer approves infinite visagoCoin usage to visagoCore
  const marketplaceAddress = visagoCore.address;
  const maxUint = ethers.constants.MaxUint256;
  console.log(marketplaceAddress);
  let allowance = await visagoCoin.allowance(deployer.address, marketplaceAddress);
  console.log(`Before appprove allowance: ${ethers.utils.formatUnits(allowance, 18)} VGS`);
  await visagoCoin.approve(marketplaceAddress, maxUint);
  allowance = await visagoCoin.allowance(deployer.address, marketplaceAddress);
  console.log(`After approve, allowance: ${ethers.utils.formatUnits(allowance, 18)} VGS`);
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
