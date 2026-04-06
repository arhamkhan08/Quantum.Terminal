// Global Balance State
let balance = 45290.00;

// Initialize Live Clock
function updateClock() {
    const now = new Date();
    document.getElementById('live-clock').innerText = now.toLocaleString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' 
    });
}
setInterval(updateClock, 1000);

// Initialize Chart.js
const ctx = document.getElementById('mainChart').getContext('2d');
let myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Market Value',
            data: [65, 59, 80, 81, 56, 95],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { display: false }, x: { grid: { display: false } } }
    }
});

// Activity Data
const activities = [
    { asset: "Bitcoin", type: "Buy", amount: "+0.045 BTC", status: "Completed" },
    { asset: "Solana", type: "Sell", amount: "-12.5 SOL", status: "Pending" },
    { asset: "Ethereum", type: "Buy", amount: "+1.2 ETH", status: "Completed" }
];

function renderActivity() {
    const body = document.getElementById('activityBody');
    body.innerHTML = '';
    activities.forEach((act, index) => {
        body.innerHTML += `
            <tr class="border-b border-white/5">
                <td class="py-4 font-bold">${act.asset}</td>
                <td class="py-4 text-gray-400">${act.type}</td>
                <td class="py-4 font-mono">${act.amount}</td>
                <td class="py-4"><span class="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs">${act.status}</span></td>
                <td class="py-4"><button onclick="cancelTrade(${index})" class="text-red-500 text-sm hover:underline">Cancel</button></td>
            </tr>
        `;
    });
}

// Working Buttons
document.getElementById('depositBtn').addEventListener('click', async () => {
    const { value: amount } = await Swal.fire({
        title: 'Enter Deposit Amount',
        input: 'number',
        background: '#111',
        color: '#fff',
        inputAttributes: { step: '100' },
        showCancelButton: true
    });

    if (amount) {
        balance += parseFloat(amount);
        document.getElementById('total-balance').innerText = `$${balance.toLocaleString()}`;
        Swal.fire('Success', 'Funds deposited to Quantum Wallet', 'success');
        
        // Add to activity
        activities.unshift({ asset: "USD Cash", type: "Deposit", amount: `+$${amount}`, status: "Completed" });
        renderActivity();
    }
});

function cancelTrade(index) {
    Swal.fire({
        title: 'Are you sure?',
        text: "This trade will be aborted!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        background: '#111',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            activities.splice(index, 1);
            renderActivity();
        }
    });
}

function updateChart(asset) {
    // Randomize chart data for effect
    myChart.data.datasets[0].data = Array.from({length: 6}, () => Math.floor(Math.random() * 100));
    myChart.update();
    Swal.fire({
        toast: true,
        position: 'top-end',
        title: `Switched to ${asset} Feed`,
        timer: 2000,
        showConfirmButton: false
    });
}

// Boot
renderActivity();
updateClock();