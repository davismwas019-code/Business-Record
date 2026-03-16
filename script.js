let records = JSON.parse(localStorage.getItem('records')) || [];
let totalSales = 0;
let totalExpenses = 0;

// DOM elements
const descriptionInput = document.getElementById('description');
const saleAmountInput = document.getElementById('saleAmount');
const expenseAmountInput = document.getElementById('expenseAmount');
const addRecordBtn = document.getElementById('addRecord');
const recordTable = document.getElementById('recordTable');
const totalSalesDisplay = document.getElementById('totalSales');
const totalExpensesDisplay = document.getElementById('totalExpenses');
const netProfitDisplay = document.getElementById('netProfit');
const exportCSVBtn = document.getElementById('exportCSV');
const clearRecordsBtn = document.getElementById('clearRecords');

// Load data on page load
window.onload = () => {
  updateDashboard();
  renderTable();
};

// Add record
addRecordBtn.addEventListener('click', () => {
  const description = descriptionInput.value;
  const saleAmount = parseFloat(saleAmountInput.value) || 0;
  const expenseAmount = parseFloat(expenseAmountInput.value) || 0;
  
  if (!description) return alert('Enter a description');

  const record = {
    date: new Date().toLocaleDateString(),
    description,
    saleAmount,
    expenseAmount
  };

  records.push(record);
  saveRecords();
  updateDashboard();
  renderTable();
  clearInputs();
});

// Save to localStorage
function saveRecords() {
  localStorage.setItem('records', JSON.stringify(records));
}

// Update totals
function updateDashboard() {
  totalSales = records.reduce((sum, r) => sum + r.saleAmount, 0);
  totalExpenses = records.reduce((sum, r) => sum + r.expenseAmount, 0);
  const netProfit = totalSales - totalExpenses;

  totalSalesDisplay.textContent = `KES ${totalSales}`;
  totalExpensesDisplay.textContent = `KES ${totalExpenses}`;
  netProfitDisplay.textContent = `KES ${netProfit}`;
}

// Render table
function renderTable() {
  recordTable.innerHTML = '';
  records.forEach((r, index) => {
    const row = `
      <tr>
        <td>${r.date}</td>
        <td>${r.description}</td>
        <td>${r.saleAmount}</td>
        <td>${r.expenseAmount}</td>
        <td><button onclick="deleteRecord(${index})">Delete</button></td>
      </tr>
    `;
    recordTable.insertAdjacentHTML('beforeend', row);
  });
}

// Delete record
function deleteRecord(index) {
  records.splice(index, 1);
  saveRecords();
  updateDashboard();
  renderTable();
}

// Clear inputs
function clearInputs() {
  descriptionInput.value = '';
  saleAmountInput.value = '';
  expenseAmountInput.value = '';
}

// Export to CSV
exportCSVBtn.addEventListener('click', () => {
  let csv = 'Date,Description,Sale Amount,Expense Amount\n';
  records.forEach(r => {
    csv += `${r.date},${r.description},${r.saleAmount},${r.expenseAmount}\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'business-records.csv';
  a.click();
});

// Clear all records
clearRecordsBtn.addEventListener('click', () => {
  records = [];
  saveRecords();
  updateDashboard();
  renderTable();
});