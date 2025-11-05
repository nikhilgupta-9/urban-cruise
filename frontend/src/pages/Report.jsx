import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { leadsAPI } from "../services/api"; // ✅ import the API helper

const Report = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ fetch all leads using api.js helper
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const data = await leadsAPI.getLeads(); // no filters → get all leads
        setLeads(data);
      } catch (error) {
        console.error("Error fetching leads:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  // export to Excel
  const exportToExcel = () => {
    if (!leads.length) return alert("No leads available to export!");
    const worksheet = XLSX.utils.json_to_sheet(
      leads.map((lead) => ({
        Name: lead.name,
        Email: lead.email,
        Phone: lead.phone,
        Source: lead.source,
        Status: lead.status,
        Date: new Date(lead.createdAt).toLocaleDateString(),
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads Report");
    XLSX.writeFile(workbook, "leads_report.xlsx");
  };

  if (loading) {
    return <div className="text-center mt-5">Loading leads...</div>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Leads Report</h3>

      <button className="btn btn-success mb-3" onClick={exportToExcel}>
        Export to Excel
      </button>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
            <th>S No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Source</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.length > 0 ? (
              leads.map((lead, index) => (
                <tr key={lead._id}>
                    <td>{index + 1} </td>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.source}</td>
                  <td>{lead.status}</td>
                  <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Report;
