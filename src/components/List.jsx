import React, { useState, useEffect } from 'react';
import Pagination from '@mui/material/Pagination';
import '../assets/css/list.css';
import More from "./More";

function List({ filteredData }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4; 
  const pageCount = Math.ceil(filteredData.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredData]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const currentItems = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <div className="list-container">
        {currentItems.map(item => (
          <div className="card" key={item.code}>
            <img src={item.photo} alt={item.name} />
            <h3>{item.name}</h3>
            <button onClick={() => setSelectedItem(item)}>More</button>
          </div>
        ))}
      </div>

      <Pagination
        count={pageCount}
        page={currentPage}
        onChange={handlePageChange}
        color="primary"
        style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}
      />

      <More item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

export default List;
