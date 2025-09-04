import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Pev {
    id: number;
    make: string;
    model: string;
    year: number;
    vin: string;
    license_plate: string;
    owner_name: string;
    status: string;
    expiration_date: string;
    created_at: string;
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

interface Filters {
    search?: string;
    status?: string;
}

interface Props {
    pevs: PaginatedPevs;
    filters: Filters;
    [key: string]: unknown;
}

export default function Index({ pevs, filters }: Props) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');

    const handleSearch = () => {
        router.get('/pevs', {
            search: searchTerm,
            status: statusFilter,
        }, {
            preserveState: true,
        });
    };

    const handleClearFilters = () => {
        setSearchTerm('');
        setStatusFilter('');
        router.get('/pevs');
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

    const isExpiringSoon = (expirationDate: string) => {
        const expDate = new Date(expirationDate);
        const today = new Date();
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        
        return expDate <= thirtyDaysFromNow && expDate > today;
    };

    return (
        <AppShell>
            <Head title="My PEV Registrations" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">🚗 My PEV Registrations</h1>
                        <p className="text-gray-600 mt-2">Manage all your Personal Electric Vehicle registrations</p>
                    </div>
                    <Link href="/pevs/create">
                        <Button className="flex items-center gap-2">
                            <span>➕</span>
                            Register New PEV
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                                Search
                            </label>
                            <input
                                type="text"
                                id="search"
                                placeholder="Search by make, model, VIN, or license plate..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <div className="w-full md:w-48">
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                Status
                            </label>
                            <select
                                id="status"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">All Statuses</option>
                                <option value="active">Active</option>
                                <option value="expired">Expired</option>
                                <option value="suspended">Suspended</option>
                                <option value="transferred">Transferred</option>
                            </select>
                        </div>
                        <div className="flex gap-2 items-end">
                            <Button onClick={handleSearch}>
                                🔍 Search
                            </Button>
                            {(searchTerm || statusFilter) && (
                                <Button variant="outline" onClick={handleClearFilters}>
                                    Clear
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* PEV List */}
                <div className="bg-white rounded-lg shadow-lg">
                    {pevs.data.length > 0 ? (
                        <>
                            <div className="px-6 py-4 border-b border-gray-200">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        {pevs.total} PEV{pevs.total !== 1 ? 's' : ''} Found
                                    </h2>
                                </div>
                            </div>
                            
                            <div className="divide-y divide-gray-200">
                                {pevs.data.map((pev) => (
                                    <div key={pev.id} className="p-6 hover:bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-4">
                                                    <div>
                                                        <h3 className="text-lg font-medium text-gray-900">
                                                            {pev.year} {pev.make} {pev.model}
                                                        </h3>
                                                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-sm text-gray-600 mt-1">
                                                            <span>🆔 VIN: {pev.vin}</span>
                                                            <span>🔖 License: {pev.license_plate}</span>
                                                            <span>👤 Owner: {pev.owner_name}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex flex-wrap items-center gap-2 mt-3">
                                                    <Badge className={getStatusColor(pev.status)}>
                                                        {pev.status.charAt(0).toUpperCase() + pev.status.slice(1)}
                                                    </Badge>
                                                    
                                                    <span className="text-sm text-gray-600">
                                                        Expires: {new Date(pev.expiration_date).toLocaleDateString()}
                                                    </span>
                                                    
                                                    {isExpiringSoon(pev.expiration_date) && (
                                                        <Badge className="bg-yellow-100 text-yellow-800">
                                                            ⚠️ Expires Soon
                                                        </Badge>
                                                    )}
                                                    
                                                    <span className="text-sm text-gray-500">
                                                        Registered: {new Date(pev.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col sm:flex-row items-center gap-2 ml-4">
                                                <Link href={`/pevs/${pev.id}`}>
                                                    <Button variant="outline" size="sm">
                                                        👁️ View
                                                    </Button>
                                                </Link>
                                                <Link href={`/pevs/${pev.id}/edit`}>
                                                    <Button variant="outline" size="sm">
                                                        ✏️ Edit
                                                    </Button>
                                                </Link>
                                                {pev.status === 'active' && (
                                                    <Link href={route('ownership-transfers.create', pev.id)}>
                                                        <Button variant="outline" size="sm">
                                                            🔄 Transfer
                                                        </Button>
                                                    </Link>
                                                )}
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
                                {filters.search || filters.status ? 'No PEVs match your search' : 'No PEVs registered yet'}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                {filters.search || filters.status 
                                    ? 'Try adjusting your search criteria or clear the filters'
                                    : 'Get started by registering your first Personal Electric Vehicle'
                                }
                            </p>
                            {filters.search || filters.status ? (
                                <Button variant="outline" onClick={handleClearFilters}>
                                    Clear Filters
                                </Button>
                            ) : (
                                <Link href="/pevs/create">
                                    <Button>
                                        Register Your First PEV
                                    </Button>
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}