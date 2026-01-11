// Enhanced Chart rendering functionality

function drawEnhancedPieChart(canvasId, data, labels, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    canvas.width = 400;
    canvas.height = 400;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 30;
    const innerRadius = radius * 0.5; // For donut effect
    
    let currentAngle = -Math.PI / 2;
    const total = data.reduce((sum, val) => sum + val, 0);
    
    // Draw shadow
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 5;
    
    data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        // Outer arc
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        
        // Gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, colors[index]);
        gradient.addColorStop(1, adjustBrightness(colors[index], -20));
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Percentage label
        const labelAngle = currentAngle + sliceAngle / 2;
        const percentage = ((value / total) * 100).toFixed(1);
        const labelX = centerX + Math.cos(labelAngle) * ((radius + innerRadius) / 2);
        const labelY = centerY + Math.sin(labelAngle) * ((radius + innerRadius) / 2);
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(percentage + '%', labelX, labelY);
        
        currentAngle += sliceAngle;
    });
    
    // Create legend
    const legend = document.getElementById('pieLegend');
    if (legend) {
        legend.innerHTML = labels.map((label, index) => `
            <div class="legend-item">
                <div class="legend-color" style="background-color: ${colors[index]}"></div>
                <span class="legend-label">${label}</span>
            </div>
        `).join('');
    }
}

function drawEnhancedBarChart(canvasId, data, labels, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    canvas.width = 500;
    canvas.height = 350;
    
    const ctx = canvas.getContext('2d');
    const padding = 50;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = chartWidth / data.length;
    const maxValue = Math.max(...data);
    const barSpacing = barWidth * 0.2;
    
    // Background grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw bars with gradient
    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * chartHeight;
        const x = padding + index * barWidth + barSpacing;
        const y = canvas.height - padding - barHeight;
        
        // Gradient
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height - padding);
        gradient.addColorStop(0, colors[index]);
        gradient.addColorStop(1, adjustBrightness(colors[index], -30));
        
        ctx.fillStyle = gradient;
        ctx.shadowColor = 'rgba(0,0,0,0.2)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;
        
        // Rounded top corners
        const cornerRadius = 8;
        ctx.beginPath();
        ctx.moveTo(x + cornerRadius, y);
        ctx.lineTo(x + barWidth - barSpacing * 2 - cornerRadius, y);
        ctx.quadraticCurveTo(x + barWidth - barSpacing * 2, y, x + barWidth - barSpacing * 2, y + cornerRadius);
        ctx.lineTo(x + barWidth - barSpacing * 2, canvas.height - padding);
        ctx.lineTo(x + barSpacing, canvas.height - padding);
        ctx.lineTo(x + barSpacing, y + cornerRadius);
        ctx.quadraticCurveTo(x + barSpacing, y, x + barSpacing + cornerRadius, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowBlur = 0;
        
        // Value label on top
        ctx.fillStyle = '#212121';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(value + '%', x + (barWidth - barSpacing * 2) / 2, y - 8);
        
        // Label below
        ctx.fillStyle = '#757575';
        ctx.font = '11px Arial';
        ctx.fillText(labels[index], x + (barWidth - barSpacing * 2) / 2, canvas.height - padding + 20);
    });
}

function drawLineChart(canvasId, data, labels, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    canvas.width = 500;
    canvas.height = 350;
    
    const ctx = canvas.getContext('2d');
    const padding = 50;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const valueRange = maxValue - minValue || 1;
    
    // Background grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw line
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(74, 144, 226, 0.3)';
    ctx.shadowBlur = 10;
    
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = canvas.height - padding - ((value - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    ctx.shadowBlur = 0;
    
    // Fill area under line
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, padding, 0, canvas.height - padding);
    gradient.addColorStop(0, 'rgba(74, 144, 226, 0.3)');
    gradient.addColorStop(1, 'rgba(74, 144, 226, 0.05)');
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Draw points
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = canvas.height - padding - ((value - minValue) / valueRange) * chartHeight;
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
    
    // Labels
    labels.forEach((label, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        ctx.fillStyle = '#757575';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(label, x, canvas.height - padding + 20);
    });
}

function drawDoughnutChart(canvasId, data, labels, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    canvas.width = 400;
    canvas.height = 400;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    const innerRadius = radius * 0.6;
    
    let currentAngle = -Math.PI / 2;
    const total = data.reduce((sum, val) => sum + val, 0);
    
    data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, colors[index]);
        gradient.addColorStop(1, adjustBrightness(colors[index], -20));
        
        ctx.fillStyle = gradient;
        ctx.shadowColor = 'rgba(0,0,0,0.2)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        currentAngle += sliceAngle;
    });
    
    // Center text
    ctx.fillStyle = '#212121';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Platform', centerX, centerY - 10);
    ctx.font = 'bold 20px Arial';
    ctx.fillText('Usage', centerX, centerY + 20);
    
    // Legend
    const legend = document.getElementById('doughnutLegend');
    if (legend) {
        legend.innerHTML = labels.map((label, index) => `
            <div class="legend-item">
                <div class="legend-color" style="background-color: ${colors[index]}"></div>
                <span class="legend-label">${label}</span>
            </div>
        `).join('');
    }
}

function adjustBrightness(color, percent) {
    const num = parseInt(color.replace("#",""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// Initialize enhanced charts on page load
document.addEventListener('DOMContentLoaded', () => {
    // Enhanced pie chart
    const pieCanvas = document.getElementById('enhancedPieChart');
    if (pieCanvas) {
        drawEnhancedPieChart('enhancedPieChart', [35, 28, 25, 12], 
            ['Anxiety', 'Depression', 'Stress', 'Other'], 
            ['#4a90e2', '#9c27b0', '#ff9800', '#7cb342']);
    }
    
    // Enhanced bar chart
    const barCanvas = document.getElementById('enhancedBarChart');
    if (barCanvas) {
        drawEnhancedBarChart('enhancedBarChart', [72, 28], 
            ['Seeking Help', 'Not Seeking'], 
            ['#7cb342', '#e53935']);
    }
    
    // Line chart
    const lineCanvas = document.getElementById('lineChart');
    if (lineCanvas) {
        drawLineChart('lineChart', [45, 52, 58, 65, 72, 78], 
            ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], 
            '#4a90e2');
    }
    
    // Doughnut chart
    const doughnutCanvas = document.getElementById('doughnutChart');
    if (doughnutCanvas) {
        drawDoughnutChart('doughnutChart', [35, 25, 20, 20], 
            ['Chatbot', 'Meditation', 'Counselling', 'Resources'], 
            ['#4a90e2', '#9c27b0', '#ff9800', '#7cb342']);
    }
});

