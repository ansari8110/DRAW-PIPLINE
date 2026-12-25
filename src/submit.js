// submit.js
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import Snackbar from "./alerts/Snackbar";
import { validatePipeline } from './validatePipeline';
import './scss/submitBtn.css'

// Optional: set REACT_APP_API_URL to check pipelines on a backend instead of in the browser.
const API_URL = process.env.REACT_APP_API_URL;

const parsePipeline = async (nodes, edges) => {
    if (!API_URL) return validatePipeline(nodes, edges);

    const response = await fetch(`${API_URL}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
    });
    if (!response.ok) throw new Error('Failed to parse pipeline');
    return response.json();
};

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ show: false, message: '', type: '' });
    

    const showSnackbar = (message, type) => {
        // A new id restarts the snackbar, so the same message can show again.
        setSnackbar({ id: Date.now(), show: true, message, type });
        // setTimeout(() => setSnackbar({ show: false, message: '', type: '' , duration: 1000000}));
    };

    const handleSubmit = async () => {
        setLoading(true); // Start loading
        try {
            const result = await parsePipeline(nodes, edges);

            // Success Message
            const counts = `Nodes: ${result.num_nodes}, Edges: ${result.num_edges}`;
            if (result.is_dag) {
                showSnackbar(`Valid pipeline! ${counts}, DAG: Yes`, 'success');
            } else {
                showSnackbar(`This pipeline has a loop. ${counts}, DAG: No`, 'error');
            }
        } catch (error) {
            // Error Message
            showSnackbar("Error: Could not connect to the backend server.", "error");
        } finally {
            setLoading(false); // End loading
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
            <button 
                type="button" 
                onClick={handleSubmit}
                disabled={loading}
                className={`submit_btn ${loading ? "submit-btn-loading" : "submit-btn-failed"}`}
            >
                {loading ? 'Processing...' : 'Submit'}
            </button>

            <Snackbar key={snackbar.id} show={snackbar.show} message={snackbar.message} type={snackbar.type} />
        </div>
    );
};