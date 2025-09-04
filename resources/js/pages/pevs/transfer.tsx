import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import InputError from '@/components/input-error';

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
}

interface Props {
    pev: Pev;
    [key: string]: unknown;
}

export default function Transfer({ pev }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        new_owner_name: '',
        new_owner_address: '',
        new_owner_email: '',
        new_owner_phone: '',
        transfer_date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('ownership-transfers.store', pev.id));
    };

    return (
        <AppShell>
            <Head title={`Transfer Ownership - ${pev.year} ${pev.make} ${pev.model}`} />
            
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        🔄 Transfer PEV Ownership
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Transfer ownership of {pev.year} {pev.make} {pev.model} (License: {pev.license_plate})
                    </p>
                </div>

                {/* Warning Notice */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
                    <div className="flex items-start">
                        <div className="text-2xl mr-3">⚠️</div>
                        <div>
                            <h3 className="text-lg font-semibold text-yellow-800">Important Notice</h3>
                            <p className="text-yellow-700 mt-1">
                                Transferring ownership will immediately update the registration records and 
                                grant access to the new owner. This action cannot be easily undone. Please 
                                ensure all information is accurate before proceeding.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Current Owner Information */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">👤 Current Owner</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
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

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* New Owner Information */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">👥 New Owner Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="new_owner_name" className="block text-sm font-medium text-gray-700 mb-1">
                                    New Owner Name *
                                </label>
                                <input
                                    type="text"
                                    id="new_owner_name"
                                    value={data.new_owner_name}
                                    onChange={(e) => setData('new_owner_name', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Full legal name of new owner"
                                    required
                                />
                                <InputError message={errors.new_owner_name} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="new_owner_email" className="block text-sm font-medium text-gray-700 mb-1">
                                    New Owner Email *
                                </label>
                                <input
                                    type="email"
                                    id="new_owner_email"
                                    value={data.new_owner_email}
                                    onChange={(e) => setData('new_owner_email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="newowner@example.com"
                                    required
                                />
                                <InputError message={errors.new_owner_email} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="new_owner_phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    New Owner Phone
                                </label>
                                <input
                                    type="tel"
                                    id="new_owner_phone"
                                    value={data.new_owner_phone}
                                    onChange={(e) => setData('new_owner_phone', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="(555) 123-4567"
                                />
                                <InputError message={errors.new_owner_phone} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="transfer_date" className="block text-sm font-medium text-gray-700 mb-1">
                                    Transfer Date *
                                </label>
                                <input
                                    type="date"
                                    id="transfer_date"
                                    value={data.transfer_date}
                                    onChange={(e) => setData('transfer_date', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <InputError message={errors.transfer_date} className="mt-1" />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="new_owner_address" className="block text-sm font-medium text-gray-700 mb-1">
                                    New Owner Address *
                                </label>
                                <textarea
                                    id="new_owner_address"
                                    value={data.new_owner_address}
                                    onChange={(e) => setData('new_owner_address', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Complete address including street, city, state, and zip code"
                                    required
                                />
                                <InputError message={errors.new_owner_address} className="mt-1" />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                                    Transfer Notes
                                </label>
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Any additional notes about this transfer (sale price, reason for transfer, etc.)"
                                />
                                <InputError message={errors.notes} className="mt-1" />
                            </div>
                        </div>
                    </div>

                    {/* Vehicle Summary */}
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">🚗 Vehicle Being Transferred</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                                <label className="block font-medium text-gray-700">Make</label>
                                <p className="text-gray-900">{pev.make}</p>
                            </div>
                            <div>
                                <label className="block font-medium text-gray-700">Model</label>
                                <p className="text-gray-900">{pev.model}</p>
                            </div>
                            <div>
                                <label className="block font-medium text-gray-700">Year</label>
                                <p className="text-gray-900">{pev.year}</p>
                            </div>
                            <div>
                                <label className="block font-medium text-gray-700">License Plate</label>
                                <p className="text-gray-900 font-mono">{pev.license_plate}</p>
                            </div>
                            <div className="md:col-span-4">
                                <label className="block font-medium text-gray-700">VIN</label>
                                <p className="text-gray-900 font-mono">{pev.vin}</p>
                            </div>
                        </div>
                    </div>

                    {/* Confirmation */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <div className="flex items-start">
                            <div className="text-2xl mr-3">⚠️</div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-red-800">Confirm Transfer</h3>
                                <p className="text-red-700 mt-1">
                                    By submitting this form, you confirm that:
                                </p>
                                <ul className="list-disc list-inside text-red-700 mt-2 space-y-1">
                                    <li>All information provided is accurate and complete</li>
                                    <li>You have the legal authority to transfer this vehicle</li>
                                    <li>The new owner has agreed to accept ownership</li>
                                    <li>You understand this action will immediately transfer system access</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end space-x-4 pt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Cancel Transfer
                        </Button>
                        <Button 
                            type="submit" 
                            disabled={processing}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            {processing ? 'Processing Transfer...' : '🔄 Complete Transfer'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppShell>
    );
}