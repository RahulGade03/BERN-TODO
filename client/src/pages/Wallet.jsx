import { Web3 } from 'web3'
import { useNavigate } from 'react-router-dom'
import ABI from '../pages/ABI.json'

const Wallet = ({ setState }) => {
  const navigate = useNavigate();

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        console.log(web3, accounts);
        const contractAddress = "0xbf0cc4b1387562b18d57449f337491af0e3a84bd";
        const contract = new web3.eth.Contract(ABI, contractAddress);
        setState({ web3: web3, account: accounts[0], contract: contract });
        navigate("/viewAllTasks");
      } else {
        alert("Please install MetaMask to use this feature.");
      }
    } catch (error) {
      console.log("Error connecting to wallet:", error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-100">
      <button
        onClick={connectWallet}
        className="px-6 py-3 bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-lg font-semibold rounded-xl shadow-md hover:from-teal-700 hover:to-indigo-700 transition-all"
      >
        Connect Wallet
      </button>
    </div>
  )
}

export default Wallet
