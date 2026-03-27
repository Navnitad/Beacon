// File input references
const amazonFileInput = document.getElementById('amazon-file');
const brokerFileInput = document.getElementById('broker-file');
const amazonFileName = document.getElementById('amazon-file-name');
const brokerFileName = document.getElementById('broker-file-name');
const compareBtn = document.getElementById('compare-btn');
const analysisSection = document.getElementById('analysis');

let amazonFile = null;
let brokerFile = null;

// File selection handlers
amazonFileInput.addEventListener('change', (e) => {
  amazonFile = e.target.files[0];
  if (amazonFile) {
    amazonFileName.textContent = amazonFile.name;
    amazonFileName.classList.add('active');
    document.getElementById('amazon-upload').classList.add('has-file');
  }
  toggleCompareBtn();
});

brokerFileInput.addEventListener('change', (e) => {
  brokerFile = e.target.files[0];
  if (brokerFile) {
    brokerFileName.textContent = brokerFile.name;
    brokerFileName.classList.add('active');
    document.getElementById('broker-upload').classList.add('has-file');
  }
  toggleCompareBtn();
});

function toggleCompareBtn() {
  compareBtn.disabled = !(amazonFile && brokerFile);
}

// Compare button — uses dummy data for now
compareBtn.addEventListener('click', () => {
  const results = getDummyData();
  renderAnalysis(results);
});

function getDummyData() {
  return [
    { entry: 'ENT-2024-001', description: 'Electronic Components (PCB)', amazonVal: 12500.00, brokerVal: 12500.00 },
    { entry: 'ENT-2024-002', description: 'Lithium-Ion Batteries', amazonVal: 8750.00, brokerVal: 9100.00 },
    { entry: 'ENT-2024-003', description: 'Plastic Casings (ABS)', amazonVal: 3200.00, brokerVal: 3200.00 },
    { entry: 'ENT-2024-004', description: 'Steel Fasteners', amazonVal: 1450.00, brokerVal: 1520.00 },
    { entry: 'ENT-2024-005', description: 'LCD Display Panels', amazonVal: 22000.00, brokerVal: 22000.00 },
    { entry: 'ENT-2024-006', description: 'Rubber Gaskets', amazonVal: 670.00, brokerVal: null },
    { entry: 'ENT-2024-007', description: 'Copper Wiring Harness', amazonVal: null, brokerVal: 4300.00 },
    { entry: 'ENT-2024-008', description: 'Aluminum Enclosures', amazonVal: 5600.00, brokerVal: 5600.00 },
    { entry: 'ENT-2024-009', description: 'Ceramic Capacitors', amazonVal: 980.00, brokerVal: 1050.00 },
    { entry: 'ENT-2024-010', description: 'Silicone Adhesive', amazonVal: 2100.00, brokerVal: 2100.00 },
    { entry: 'ENT-2024-011', description: 'Optical Fiber Cable', amazonVal: 15400.00, brokerVal: 14800.00 },
    { entry: 'ENT-2024-012', description: 'Thermal Paste Compound', amazonVal: 340.00, brokerVal: null },
  ];
}

function renderAnalysis(data) {
  let matched = 0, mismatched = 0, amazonOnly = 0, brokerOnly = 0;

  const rows = data.map(item => {
    let status, diff, diffClass;

    if (item.amazonVal != null && item.brokerVal != null) {
      diff = item.amazonVal - item.brokerVal;
      if (diff === 0) {
        status = 'match';
        matched++;
        diffClass = 'diff-zero';
      } else {
        status = 'mismatch';
        mismatched++;
        diffClass = 'diff-positive';
      }
    } else if (item.amazonVal != null && item.brokerVal == null) {
      status = 'amazon-only';
      amazonOnly++;
      diff = null;
      diffClass = '';
    } else {
      status = 'broker-only';
      brokerOnly++;
      diff = null;
      diffClass = '';
    }

    const statusLabels = {
      'match': 'Match',
      'mismatch': 'Mismatch',
      'amazon-only': 'Amazon Only',
      'broker-only': 'Broker Only'
    };

    return `<tr>
      <td>${item.entry}</td>
      <td>${item.description}</td>
      <td>${item.amazonVal != null ? '$' + item.amazonVal.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}</td>
      <td>${item.brokerVal != null ? '$' + item.brokerVal.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}</td>
      <td class="${diffClass}">${diff != null ? (diff >= 0 ? '+' : '') + '$' + diff.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}</td>
      <td><span class="status-badge ${status}">${statusLabels[status]}</span></td>
    </tr>`;
  });

  document.getElementById('match-count').textContent = matched;
  document.getElementById('mismatch-count').textContent = mismatched;
  document.getElementById('amazon-only-count').textContent = amazonOnly;
  document.getElementById('broker-only-count').textContent = brokerOnly;
  document.getElementById('results-body').innerHTML = rows.join('');

  analysisSection.hidden = false;
  analysisSection.scrollIntoView({ behavior: 'smooth' });
}
