import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface User {
    id: number;
    name: string;
    email: string;
}

interface OwnershipTransfer {
    id: number;
    previous_owner_name: string;
    new_owner_name: string;
    transfer_date: string;
    status: string;
    from_user: User;
    to_user: User;
}

interface Pev {
    id: number;
    make: string;
    model: string;
    year: number;
    vin: string;
    license_plate: string;
    owner_name: string;
    owner_address: string;
    owner_email: string;
    owner_phone: string;
    registration_date: string;
    expiration_date: string;
    status: string;
    notes: string;
    created_at: string;
    updated_at: string;
    user: User;
    transfers: OwnershipTransfer[];
}

interface Props {
    pev: Pev;
    canEdit: boolean;
    [key: string]: unknown;
}

export default function Show({ pev, canEdit }: Props) {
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

    const isExpired = () => {
        return new Date(pev.expiration_date) < new Date();
    };

    const isExpiringSoon = () => {
        const expDate = new Date(pev.expiration_date);
        const today = new Date();
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        
        return expDate <= thirtyDaysFromNow && expDate > today;
    };

    const getDaysUntilExpiration = () => {
        const expDate = new Date(pev.expiration_date);
        const today = new Date();
        const diffTime = expDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <AppShell>
            <Head title={`${pev.year} ${pev.make} ${pev.model} - PEV Details`} />
            
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            🚗 {pev.year} {pev.make} {pev.model}
                        </h1>
                        <p className="text-gray-600 mt-2">PEV Registration Details</p>
                        <div className="flex items-center gap-4 mt-4">
                            <Badge className={getStatusColor(pev.status)}>
                                {pev.status.charAt(0).toUpperCase() + pev.status.slice(1)}
                            </Badge>
                            {isExpired() && (
                                <Badge className="bg-red-100 text-red-800">
                                    ❌ Expired
                                </Badge>
                            )}
                            {isExpiringSoon() && !isExpired() && (
                                <Badge className="bg-yellow-100 text-yellow-800">
                                    ⚠️ Expires in {getDaysUntilExpiration()} days
                                </Badge>
                            )}
                        </div>
                    </div>
                    {canEdit && (
                        <div className="flex gap-2">
                            <Link href={`/pevs/${pev.id}/edit`}>
                                <Button variant="outline">
                                    ✏️ Edit
                                </Button>
                            </Link>
                            {pev.status === 'active' && (
                                <Link href={route('ownership-transfers.create', pev.id)}>
                                    <Button variant="outline">
                                        🔄 Transfer Ownership
                                    </Button>
                                </Link>
                            )}
                        </div>
                    )}
                </div>

                {/* Vehicle Information */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">🚗 Vehicle Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Make</label>
                            <p className="text-lg text-gray-900">{pev.make}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Model</label>
                            <p className="text-lg text-gray-900">{pev.model}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Year</label>
                            <p className="text-lg text-gray-900">{pev.year}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">License Plate</label>
                            <p className="text-lg text-gray-900 font-mono">{pev.license_plate}</p>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">VIN (Vehicle Identification Number)</label>
                            <p className="text-lg text-gray-900 font-mono">{pev.vin}</p>
                        </div>
                    </div>
                </div>

                {/* Owner Information */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">👤 Owner Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Owner Name</label>
                            <p className="text-lg text-gray-900">{pev.owner_name}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <p className="text-lg text-gray-900">{pev.owner_email}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone</label>
                            <p className="text-lg text-gray-900">{pev.owner_phone || 'Not provided'}</p>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Address</label>
                            <p className="text-lg text-gray-900 whitespace-pre-line">{pev.owner_address}</p>
                        </div>
                    </div>
                </div>

                {/* Registration Information */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">📅 Registration Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Registration Date</label>
                            <p className="text-lg text-gray-900">
                                {new Date(pev.registration_date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Expiration Date</label>
                            <p className={`text-lg ${isExpired() ? 'text-red-600' : isExpiringSoon() ? 'text-yellow-600' : 'text-gray-900'}`}>
                                {new Date(pev.expiration_date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                                {isExpired() && <span className="ml-2 text-red-600">⚠️ EXPIRED</span>}
                                {isExpiringSoon() && !isExpired() && (
                                    <span className="ml-2 text-yellow-600">⚠️ Expires in {getDaysUntilExpiration()} days</span>
                                )}
                            </p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <Badge className={getStatusColor(pev.status)}>
                                {pev.status.charAt(0).toUpperCase() + pev.status.slice(1)}
                            </Badge>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Registered By</label>
                            <p className="text-lg text-gray-900">{pev.user.name}</p>
                        </div>
                        {pev.notes && (
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
                                <p className="text-lg text-gray-900 whitespace-pre-line">{pev.notes}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Ownership Transfer History */}
                {pev.transfers && pev.transfers.length > 0 && (
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">🔄 Ownership Transfer History</h2>
                        <div className="space-y-4">
                            {pev.transfers.map((transfer) => (
                                <div key={transfer.id} className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-medium text-gray-900">
                                            Transfer from {transfer.previous_owner_name} to {transfer.new_owner_name}
                                        </h3>
                                        <Badge className={getStatusColor(transfer.status)}>
                                            {transfer.status.charAt(0).toUpperCase() + transfer.status.slice(1)}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        Transfer Date: {new Date(transfer.transfer_date).toLocaleDateString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* System Information */}
                <div className="bg-gray-50 rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">📊 System Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
                        <div>
                            <label className="block font-medium">Record Created</label>
                            <p>{new Date(pev.created_at).toLocaleString()}</p>
                        </div>
                        <div>
                            <label className="block font-medium">Last Updated</label>
                            <p>{new Date(pev.updated_at).toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between">
                    <Button variant="outline" onClick={() => window.history.back()}>
                        ← Back
                    </Button>
                    {canEdit && (
                        <div className="space-x-2">
                            <Link href="/pevs">
                                <Button variant="outline">
                                    📋 View All PEVs
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}