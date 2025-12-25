import React from 'react';

function More({ item, onClose }) {
  if (!item){
     return null; 
  } 

  return (
    <>
      <div className="overlay" onClick={onClose}>
        <div className="popup" onClick={(e) => e.stopPropagation()}>
          <img src={item.photo} alt={item.name} />
          <h2>{item.name}</h2>
          <p><strong>Code:</strong> {item.code}</p>
          <p>{item.description}</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>

      <style jsx>{`
      button {
  margin-bottom: 16px;
  padding: 10px 22px;
  border: none;
  border-radius: 20px;
  background: #4f46e5;
  color: #fff;
  cursor: pointer;
}
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }
        .popup {
          background: white;
          padding: 20px;
          border-radius: 10px;
          max-width: 400px;
          width: 90%;
          text-align: center;
        }
        img {
          max-width: 100%;
          border-radius: 8px;
          margin-bottom: 15px;
        }
      `}</style>
    </>
  );
}

export default More;
