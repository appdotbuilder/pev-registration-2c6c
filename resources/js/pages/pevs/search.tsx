import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Pev {
    id: number;
    make: string;
    model: string;
    year: number;
    license_plate: string;
    status: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedPevs {
    data: Pev[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface Props {
    pevs?: PaginatedPevs;
    search?: string;
    [key: string]: unknown;
}

export default function Search({ pevs, search: initialSearch }: Props) {
    const [searchTerm, setSearchTerm] = useState(initialSearch || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim().length < 3) {
            alert('Please enter at least 3 characters to search');
            return;
        }
        router.get('/search/results', { search: searchTerm });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'expired':
                return 'bg-red-100 text-red-800';
            case 'suspended':
                return 'bg-yellow-100 text-yellow-800';
            case 'transferred':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <>
            <Head title="PEV Public Search" />
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            🔍 PEV Public Registry Search
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Search the public registry to verify PEV registration status
                        </p>
                    </div>

                    {/* Search Form */}
                    <div className="max-w-2xl mx-auto mb-8">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <form onSubmit={handleSearch} className="space-y-4">
                                <div>
                                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                                        Search by Make, Model, License Plate, or VIN
                                    </label>
                                    <input
                                        type="text"
                                        id="search"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                        placeholder="Enter at least 3 characters to search..."
                                        required
                                        minLength={3}
                                    />
                                </div>
                                <Button type="submit" className="w-full">
                                    🔍 Search PEV Registry
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Search Results */}
                    {pevs && (
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-white rounded-lg shadow-lg">
                                <div className="px-6 py-4 border-b border-gray-200">
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        Search Results for "{initialSearch}"
                                    </h2>
                                    <p className="text-gray-600">
                                        {pevs.total} registration{pevs.total !== 1 ? 's' : ''} found
                                    </p>
                                </div>
                                
                                {pevs.data.length > 0 ? (
                                    <>
                                        <div className="divide-y divide-gray-200">
                                            {pevs.data.map((pev) => (
                                                <div key={pev.id} className="p-6 hover:bg-gray-50">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex-1">
                                                            <h3 className="text-lg font-medium text-gray-900">
                                                                {pev.year} {pev.make} {pev.model}
                                                            </h3>
                                                            <p className="text-gray-600 mt-1">
                                                                License Plate: <span className="font-mono">{pev.license_plate}</span>
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <Badge className={getStatusColor(pev.status)}>
                                                                {pev.status.charAt(0).toUpperCase() + pev.status.slice(1)}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        {/* Pagination */}
                                        {pevs.links.length > 3 && (
                                            <div className="px-6 py-4 border-t border-gray-200">
                                                <div className="flex justify-between items-center">
                                                    <div className="text-sm text-gray-600">
                                                        Showing {(pevs.current_page - 1) * pevs.per_page + 1} to{' '}
                                                        {Math.min(pevs.current_page * pevs.per_page, pevs.total)} of{' '}
                                                        {pevs.total} results
                                                    </div>
                                                    <div className="flex gap-1">
                                                        {pevs.links.map((link, index) => (
                                                            <button
                                                                key={index}
                                                                onClick={() => link.url && router.get(link.url)}
                                                                disabled={!link.url}
                                                                className={`px-3 py-1 text-sm border rounded ${
                                                                    link.active
                                                                        ? 'bg-blue-500 text-white border-blue-500'
                                                                        : link.url
                                                                        ? 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                                        : 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                                                }`}
                                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="p-12 text-center">
                                        <div className="text-6xl mb-4">🔍</div>
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                                            No PEVs found
                                        </h3>
                                        <p className="text-gray-600 mb-6">
                                            No registered PEVs match your search criteria. Try a different search term.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Information Section */}
                    <div className="max-w-4xl mx-auto mt-8">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                ℹ️ About This Search
                            </h3>
                            <div className="prose text-gray-600">
                                <p>
                                    This public search allows you to verify the registration status of Personal Electric Vehicles (PEVs) 
                                    in our registry. The search provides basic information including:
                                </p>
                                <ul className="list-disc list-inside mt-2 space-y-1">
                                    <li>Vehicle make, model, and year</li>
                                    <li>License plate number</li>
                                    <li>Current registration status</li>
                                </ul>
                                <p className="mt-4">
                                    For privacy protection, detailed owner information and vehicle identification numbers (VINs) 
                                    are not displayed in public search results.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="text-center mt-8">
                        <div className="space-y-4">
                            <p className="text-gray-600">
                                Are you a PEV owner?
                            </p>
                            <div className="flex justify-center gap-4">
                                <Button variant="outline" onClick={() => router.get('/login')}>
                                    Sign In
                                </Button>
                                <Button onClick={() => router.get('/register')}>
                                    Create Account
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}