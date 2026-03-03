import './App.css'
import { NavLink, Routes, Route, Navigate } from 'react-router-dom'

const sections = [
  { id: 'profile', label: 'Garden Profile', path: '/garden-profile' },
  { id: 'plantation', label: 'Plantation Details', path: '/plantation-details' },
  { id: 'maintenance', label: 'Maintenance', path: '/maintenance' },
  { id: 'harvesting', label: 'Harvesting & Utilization', path: '/harvesting-utilization' },
  { id: 'monitoring', label: 'Monitoring', path: '/monitoring' },
  { id: 'alerts', label: 'Alerts & Notifications', path: '/alerts-notifications' },
]

function GardenProfile() {
  return (
    <>
      <h2>Herbal Garden Profile</h2>
      <p className="section-subtitle">
        Basic details of the herbal garden maintained by the AAM Centre.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label>Health Facility Name</label>
          <input type="text" placeholder="Auto fetched / enter for demo" />
        </div>
        <div className="form-field">
          <label>Type of Herbal Garden</label>
          <select>
            <option value="">Select type</option>
            <option>Mini (50–100 sqm)</option>
            <option>Medium (100–500 sqm)</option>
            <option>Large (&gt;500 sqm)</option>
          </select>
        </div>
        <div className="form-field">
          <label>Location</label>
          <input type="text" placeholder="Google Map / Rajdharaa GIS link" />
        </div>
        <div className="form-field">
          <label>Area of Garden</label>
          <input type="text" placeholder="Area in sq. ft / sq. m" />
        </div>
        <div className="form-field">
          <label>Year of Establishment</label>
          <input type="number" placeholder="YYYY" />
        </div>
        <div className="form-field">
          <label>Garden Layout</label>
          <input type="file" />
        </div>
        <div className="form-field">
          <label>Garden In-charge</label>
          <input type="text" placeholder="Name of In-charge" />
        </div>
        <div className="form-field">
          <label>Contact Number</label>
          <input type="tel" placeholder="Mobile number" />
        </div>
        <div className="form-field">
          <label>Registration Photo</label>
          <input type="file" />
        </div>
      </div>
    </>
  )
}

function PlantationDetails() {
  return (
    <>
      <h2>Plantation Details</h2>
      <p className="section-subtitle">
        Master list of medicinal plant species available in the garden.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label>Botanical Name</label>
          <input type="text" placeholder="e.g. Ocimum tenuiflorum" />
        </div>
        <div className="form-field">
          <label>Common Name</label>
          <input type="text" placeholder="e.g. Tulsi" />
        </div>
        <div className="form-field">
          <label>Number of Plants</label>
          <input type="number" min="0" />
        </div>
        <div className="form-field">
          <label>Plantation Date</label>
          <input type="date" />
        </div>
        <div className="form-field">
          <label>Source of Saplings</label>
          <select>
            <option value="">Select source</option>
            <option>Forest Department</option>
            <option>AYUSH Institutions</option>
            <option>Local Nursery</option>
          </select>
        </div>
        <div className="form-field">
          <label>Expected Maturity Period</label>
          <input type="text" placeholder="e.g. 6 months" />
        </div>
        <div className="form-field">
          <label>Seasonal Requirements</label>
          <textarea rows="3" placeholder="Water, shade, soil type, etc." />
        </div>
      </div>
    </>
  )
}

function MaintenanceReporting() {
  return (
    <>
      <h2>Maintenance Reporting</h2>
      <p className="section-subtitle">
        Monthly / quarterly updates on garden upkeep and health.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label>Reporting Period</label>
          <input type="month" />
        </div>
        <div className="form-field">
          <label>Watering Frequency</label>
          <input type="text" placeholder="e.g. Daily, alternate days" />
        </div>
        <div className="form-field">
          <label>Manure / Fertilizer Used</label>
          <textarea rows="2" placeholder="Type, quantity, frequency" />
        </div>
        <div className="form-field">
          <label>Pest Control</label>
          <textarea rows="2" placeholder="Pesticides or natural pest control used" />
        </div>
        <div className="form-field">
          <label>Weeding Done</label>
          <input type="text" placeholder="Frequency / last date" />
        </div>
        <div className="form-field">
          <label>Soil Maintenance</label>
          <textarea rows="2" placeholder="Mulching, aeration, composting etc." />
        </div>
        <div className="form-field">
          <label>Saplings Replaced</label>
          <input type="number" min="0" placeholder="Number of saplings replaced" />
        </div>
        <div className="form-field">
          <label>Garden Cleanliness Status</label>
          <select>
            <option value="">Select status</option>
            <option>Excellent</option>
            <option>Good</option>
            <option>Needs Improvement</option>
          </select>
        </div>
        <div className="form-field">
          <label>Issues Faced (with photos)</label>
          <textarea rows="3" placeholder="Describe any issues" />
          <input type="file" multiple />
        </div>
        <div className="form-field">
          <label>Monthly Geo-tagged Photos</label>
          <input type="file" multiple />
        </div>
      </div>
    </>
  )
}

function HarvestingUtilization() {
  return (
    <>
      <h2>Harvesting & Utilization</h2>
      <p className="section-subtitle">
        Capture harvesting events and how produce is utilized.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label>Harvesting Done</label>
          <select>
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div className="form-field">
          <label>Date of Harvesting</label>
          <input type="date" />
        </div>
        <div className="form-field">
          <label>Type of Plant Harvested</label>
          <input type="text" placeholder="Plant name / species" />
        </div>
        <div className="form-field">
          <label>Quantity Harvested</label>
          <input type="text" placeholder="e.g. 5 kg, 30 bunches" />
        </div>
        <div className="form-field full-width">
          <label>Utilization</label>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" /> Distributed to patients
            </label>
            <label>
              <input type="checkbox" /> Used in pharmacy
            </label>
            <label>
              <input type="checkbox" /> Sent to Rasayan Shala
            </label>
            <label>
              <input type="checkbox" /> Wastage (specify reason)
            </label>
          </div>
          <textarea rows="2" placeholder="If wastage, mention reason" />
        </div>
      </div>
    </>
  )
}

function Monitoring() {
  return (
    <>
      <h2>Monitoring by Higher Authorities</h2>
      <p className="section-subtitle">
        Feedback and ratings from district / state monitoring teams.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label>Visit Date</label>
          <input type="date" />
        </div>
        <div className="form-field">
          <label>Geo-tagged Photos</label>
          <input type="file" multiple />
        </div>
        <div className="form-field">
          <label>Garden Rating (1–5)</label>
          <input type="number" min="1" max="5" />
        </div>
        <div className="form-field">
          <label>Action Taken / Recommendations</label>
          <textarea rows="3" />
        </div>
        <div className="form-field">
          <label>Non-compliance Reporting</label>
          <textarea rows="3" />
        </div>
        <div className="form-field">
          <label>Follow-up Deadline</label>
          <input type="date" />
        </div>
      </div>
    </>
  )
}

function AlertsNotifications() {
  return (
    <>
      <h2>Alerts & Notifications</h2>
      <p className="section-subtitle">
        Configure important reminders and alert preferences.
      </p>
      <div className="form-grid">
        <div className="form-field full-width">
          <label>Alert Types</label>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" /> Pending monthly update
            </label>
            <label>
              <input type="checkbox" /> Garden not maintained
            </label>
            <label>
              <input type="checkbox" /> Upload of expired photos
            </label>
            <label>
              <input type="checkbox" /> Plantation season reminders
            </label>
          </div>
        </div>
        <div className="form-field full-width">
          <label>Alert Channels</label>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" defaultChecked /> Portal
            </label>
            <label>
              <input type="checkbox" /> SMS
            </label>
            <label>
              <input type="checkbox" /> Email
            </label>
          </div>
        </div>
      </div>
    </>
  )
}

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Programme Activities and its Tracking</h1>
          <p className="sidebar-subtitle">Herbal Garden Entry &amp; Monitoring Module</p>
        </div>
        <nav className="sidebar-nav">
          {sections.map((section) => (
            <NavLink
              key={section.id}
              to={section.path}
              className={({ isActive }) => `nav-button ${isActive ? 'active' : ''}`}
            >
              {section.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-panel">
        <div className="main-overlay">
          <header className="main-header">
            <span className="pill">Herbal Garden Monitoring</span>
            <h2 className="main-title">Track herbal garden activities in one place.</h2>
            <p className="main-description">
              Digital module for capturing profile, plantation, maintenance, harvesting, and monitoring
              data of herbal gardens under the AAM programme.
            </p>
          </header>

          <section className="section-card">
            <Routes>
              <Route path="/" element={<Navigate to="/garden-profile" replace />} />
              <Route path="/garden-profile" element={<GardenProfile />} />
              <Route path="/plantation-details" element={<PlantationDetails />} />
              <Route path="/maintenance" element={<MaintenanceReporting />} />
              <Route path="/harvesting-utilization" element={<HarvestingUtilization />} />
              <Route path="/monitoring" element={<Monitoring />} />
              <Route path="/alerts-notifications" element={<AlertsNotifications />} />
            </Routes>
            <div className="section-actions">
              <button className="primary">Save Draft</button>
              <button className="secondary">Submit</button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
