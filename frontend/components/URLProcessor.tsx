import React, { useState } from 'react';
import { URLFormData, URLFormErrors, URLProcessResponse } from '../types/url';
import { validateURLForm, hasErrors } from '../utils/validation';
import { urlAPI } from '../services/api';
import { Play, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const URLProcessor: React.FC = () => {
  const [formData, setFormData] = useState<URLFormData>({
    url: '',
    operation: 'all',
  });
  const [errors, setErrors] = useState<URLFormErrors>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<URLProcessResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof URLFormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateURLForm(formData);
    setErrors(validationErrors);

    if (!hasErrors(validationErrors)) {
      setLoading(true);
      try {
        const response = await urlAPI.process(formData);
        setResult(response);
        toast.success('URL processed successfully!');
      } catch (error: any) {
        const message = error.response?.data?.message || 'Failed to process URL';
        toast.error(message);
      } finally {
        setLoading(false);
      }
    }
  };

  const copyToClipboard = async () => {
    if (result?.processed_url) {
      try {
        await navigator.clipboard.writeText(result.processed_url);
        setCopied(true);
        toast.success('URL copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        toast.error('Failed to copy URL');
      }
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">URL Processor</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
            URL *
          </label>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            className={`input ${errors.url ? 'border-red-500' : ''}`}
            placeholder="https://example.com/path?query=value"
            disabled={loading}
          />
          {errors.url && (
            <p className="mt-1 text-sm text-red-600">{errors.url}</p>
          )}
        </div>

        <div>
          <label htmlFor="operation" className="block text-sm font-medium text-gray-700 mb-1">
            Operation *
          </label>
          <select
            id="operation"
            name="operation"
            value={formData.operation}
            onChange={handleChange}
            className={`input ${errors.operation ? 'border-red-500' : ''}`}
            disabled={loading}
          >
            <option value="all">All (Canonical + Redirection)</option>
            <option value="canonical">Canonical (Remove query params & trailing slashes)</option>
            <option value="redirection">Redirection (Force www.byfood.com & lowercase)</option>
          </select>
          {errors.operation && (
            <p className="mt-1 text-sm text-red-600">{errors.operation}</p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full flex items-center justify-center space-x-2"
          disabled={loading}
        >
          <Play size={16} />
          <span>{loading ? 'Processing...' : 'Process URL'}</span>
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Result</h3>
          <div className="space-y-2">
            <div>
              <span className="text-sm font-medium text-gray-600">Original URL:</span>
              <p className="text-sm text-gray-800 break-all">{result.original_url}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Processed URL:</span>
              <div className="flex items-center space-x-2">
                <p className="text-sm text-green-800 break-all font-medium">
                  {result.processed_url}
                </p>
                <button
                  onClick={copyToClipboard}
                  className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Operation:</span>
              <p className="text-sm text-gray-800 capitalize">{result.operation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default URLProcessor; 