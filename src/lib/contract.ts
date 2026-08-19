import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

const contractAddress = "0x9b142eDF413D93D47d588896De107b920BEe383C";

const contractABI = [
  "function saveMatch(string memory _winner, bool _draw) public",
  "function getMatchesCount() public view returns (uint256)",
  "function getMatch(uint256 index) public view returns (address, string memory, bool, uint256)"
];

export const saveMatchOnChain = async (winner: string, draw: boolean) => {
  if (!window.ethereum) {
    throw new Error("MetaMask not found");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, contractABI, signer);

  const feeData = await provider.getFeeData();

  const tx = await contract.saveMatch(winner, draw, {
    gasLimit: 200000,
    maxFeePerGas: feeData.maxFeePerGas
      ? feeData.maxFeePerGas * 2n
      : ethers.parseUnits("40", "gwei"),
    maxPriorityFeePerGas: feeData.maxPriorityFeePerGas
      ? feeData.maxPriorityFeePerGas * 2n
      : ethers.parseUnits("2", "gwei"),
  });

  await tx.wait();
  return tx.hash;
};