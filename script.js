fetch('data.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('intern-name').innerText = data.name;
    document.getElementById('referral-code').innerText = data.referralCode;
    document.getElementById('donations').innerText = data.totalDonations;
  })
  .catch(error => console.error('Error loading data:', error));
