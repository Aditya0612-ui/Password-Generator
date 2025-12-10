import './App.css'
import { useState,useCallback } from 'react'
function App() {
      // Helper to download all passwords as a text file
      const downloadPasswords = () => {
        if (history.length === 0) return;
        const content = history.map(item => `${item.name}: ${item.password}`).join('\n');
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'password-history.txt';
        a.click();
        URL.revokeObjectURL(url);
      };
    const [passwordName, setPasswordName] = useState('');
    const [history, setHistory] = useState([]);
  const [numberAllowed,setnumberAllowed] = useState(false);
  const [charAllowed,setcharAllowed] = useState(false);
  const [length,setlength] = useState(8);
  const [password,setpassword] = useState('');
  const generatePassword = useCallback(() => {
    let chars = '';
    if(charAllowed) chars += 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+[]{}|;:,.<>?';
    if(numberAllowed) chars += '0123456789';
    if(!charAllowed && !numberAllowed) {
      alert('Please select at least one option (Characters or Numbers or symbols)');
      return;
    }
    if(chars.length === 0) {
      setpassword('');
      return;
    }
    let pwd = '';
    for(let i=0;i<length;i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      pwd += chars[randomIndex];
    }
    setpassword(pwd);
  },[charAllowed,numberAllowed,length]);
  return (
    <>
    <h1 className='text-3xl md:text-4xl text-center text-white p-6 md:p-10 m-4 md:m-20'>Password generator</h1>
    <div className='container mx-auto p-4 md:p-10 bg-black-800 rounded-lg text-white w-full max-w-md md:max-w-2xl'>
    <div className='flex flex-col md:flex-row items-center mb-4 gap-2'>
       <button onClick={generatePassword} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Generate Password</button>
       {password && (
         <button
           onClick={() => navigator.clipboard.writeText(password)}
           className='ml-2 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded'
         >
           Copy
         </button>
       )}
     </div>
     {password && (
       <div className='mt-4 p-2 md:p-4 bg-gray-700 rounded'>
         <label className='block mb-2'>Generated Password:</label>
         <input type="text" value={password} readOnly className='w-full p-2 bg-gray-600 rounded text-white mb-2'/>
         <input
           type="text"
           value={passwordName}
           onChange={e => setPasswordName(e.target.value)}
           placeholder="Enter name for password"
           className='w-full p-2 bg-gray-600 rounded text-white mb-2 mt-2'
         />
         <button
           onClick={() => {
             if (password && passwordName) {
               setHistory([...history, { name: passwordName, password }]);
               setPasswordName('');
             }
           }}
           className='w-full md:w-auto bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded mt-2'
         >
           Save
         </button>
       </div>
     )}
      <div className='mb-4 flex flex-col md:flex-row gap-2'>
        <label className='mr-4'>
          <input type="checkbox" checked={charAllowed} onChange={(e) => setcharAllowed(e.target.checked)} className='mr-2'/>
          Include Characters
        </label>
        <label>
          <input type="checkbox" checked={numberAllowed} onChange={(e) => setnumberAllowed(e.target.checked)} className='mr-2'/>
          Include Numbers
        </label>
      </div>
      <div className='mb-4 flex flex-col md:flex-row items-center gap-2'>
        <label className='mr-4'>Password Length: {length}</label>
        <input type="range" min="4" max="20" value={length} onChange={(e) => setlength(parseInt(e.target.value))} className='w-full md:w-1/2'/>
      </div>
      {history.length > 0 && (
        <div className='mt-8 p-2 md:p-4 bg-gray-900 rounded'>
          <h2 className='text-lg md:text-xl mb-4'>Saved Password History</h2>
          <button
            onClick={downloadPasswords}
            className='mb-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full md:w-auto'
          >
            Download All Passwords
          </button>
          <ul>
            {history.map((item, idx) => (
              <li key={idx} className='mb-2 text-sm md:text-base flex items-center gap-2'>
                <span className='font-bold'>{item.name}:</span> <span className='bg-gray-700 px-2 py-1 rounded break-all'>{item.password}</span>
                <button
                  onClick={() => setHistory(history.filter((_, i) => i !== idx))}
                  className='bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-xs'
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </>
  )
}

export default App
