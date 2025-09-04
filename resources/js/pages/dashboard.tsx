import React from 'react';
import { Head, Link } from '@inertiajs/react';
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
    status: string;
    expiration_date: string;
    full_name?: string;
}

interface Stats {
    total: number;
    active: number;
    expired: number;
    expiring_soon: number;
}

interface Props {
    userPevs: Pev[];
    stats: Stats;
    [key: string]: unknown;
}

export default function Dashboard({ userPevs, stats }: Props) {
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
            <Head title="Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">🚗⚡ PEV Dashboard</h1>
                        <p className="text-gray-600 mt-2">Manage your Personal Electric Vehicle registrations</p>
                    </div>
                    <Link href="/pevs/create">
                        <Button className="flex items-center gap-2">
                            <span>➕</span>
                            Register New PEV
                        </Button>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <span className="text-2xl">🚗</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total PEVs</p>
                                <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <span className="text-2xl">✅</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Active</p>
                                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-yellow-100 rounded-lg">
                                <span className="text-2xl">⚠️</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Expiring Soon</p>
                                <p className="text-3xl font-bold text-yellow-600">{stats.expiring_soon}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-red-100 rounded-lg">
                                <span className="text-2xl">❌</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Expired</p>
                                <p className="text-3xl font-bold text-red-600">{stats.expired}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent PEVs */}
                <div className="bg-white rounded-lg shadow-lg">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-gray-900">Your PEV Registrations</h2>
                            <Link href="/pevs">
                                <Button variant="outline" size="sm">
                                    View All
                                </Button>
                            </Link>
                        </div>
                    </div>
                    
                    {userPevs.length > 0 ? (
                        <div className="divide-y divide-gray-200">
                            {userPevs.map((pev) => (
                                <div key={pev.id} className="p-6 hover:bg-gray-50">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4">
                                                <div>
                                                    <h3 className="text-lg font-medium text-gray-900">
                                                        {pev.year} {pev.make} {pev.model}
                                                    </h3>
                                                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                                        <span>🆔 VIN: {pev.vin}</span>
                                                        <span>🔖 License: {pev.license_plate}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center gap-4 mt-3">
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
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            <Link href={`/pevs/${pev.id}`}>
                                                <Button variant="outline" size="sm">
                                                    View Details
                                                </Button>
                                            </Link>
                                            <Link href={`/pevs/${pev.id}/edit`}>
                                                <Button variant="outline" size="sm">
                                                    Edit
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <div className="text-6xl mb-4">🚗⚡</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No PEVs registered yet</h3>
                            <p className="text-gray-600 mb-6">Get started by registering your first Personal Electric Vehicle</p>
                            <Link href="/pevs/create">
                                <Button>
                                    Register Your First PEV
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/pevs/create">
                            <Button variant="outline" className="w-full justify-start gap-2">
                                <span>➕</span>
                                Register New PEV
                            </Button>
                        </Link>
                        <Link href="/search">
                            <Button variant="outline" className="w-full justify-start gap-2">
                                <span>🔍</span>
                                Search Public Registry
                            </Button>
                        </Link>
                        <Link href="/pevs">
                            <Button variant="outline" className="w-full justify-start gap-2">
                                <span>📋</span>
                                Manage All PEVs
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}