import React from 'react';
import { Head, useForm, router } from '@inertiajs/react';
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
    registration_date: string;
    expiration_date: string;
    status: string;
    notes: string;
}

interface Props {
    pev: Pev;
    [key: string]: unknown;
}

export default function Edit({ pev }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        make: pev.make,
        model: pev.model,
        year: pev.year.toString(),
        vin: pev.vin,
        license_plate: pev.license_plate,
        owner_name: pev.owner_name,
        owner_address: pev.owner_address,
        owner_email: pev.owner_email,
        owner_phone: pev.owner_phone || '',
        registration_date: pev.registration_date,
        expiration_date: pev.expiration_date,
        status: pev.status,
        notes: pev.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('pevs.update', pev.id));
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this PEV registration? This action cannot be undone.')) {
            router.delete(route('pevs.destroy', pev.id));
        }
    };

    return (
        <AppShell>
            <Head title={`Edit ${pev.year} ${pev.make} ${pev.model}`} />
            
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        ✏️ Edit PEV Registration
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Update registration information for {pev.year} {pev.make} {pev.model}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Vehicle Information */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">🚗 Vehicle Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-1">
                                    Make *
                                </label>
                                <input
                                    type="text"
                                    id="make"
                                    value={data.make}
                                    onChange={(e) => setData('make', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., Tesla, BMW, Ford"
                                    required
                                />
                                <InputError message={errors.make} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">
                                    Model *
                                </label>
                                <input
                                    type="text"
                                    id="model"
                                    value={data.model}
                                    onChange={(e) => setData('model', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., Model 3, i4, Mustang Mach-E"
                                    required
                                />
                                <InputError message={errors.model} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
                                    Year *
                                </label>
                                <input
                                    type="number"
                                    id="year"
                                    value={data.year}
                                    onChange={(e) => setData('year', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    min="1900"
                                    max={new Date().getFullYear() + 1}
                                    placeholder="e.g., 2023"
                                    required
                                />
                                <InputError message={errors.year} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="vin" className="block text-sm font-medium text-gray-700 mb-1">
                                    VIN (Vehicle Identification Number) *
                                </label>
                                <input
                                    type="text"
                                    id="vin"
                                    value={data.vin}
                                    onChange={(e) => setData('vin', e.target.value.toUpperCase())}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                    maxLength={17}
                                    placeholder="17-character VIN"
                                    required
                                />
                                <InputError message={errors.vin} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="license_plate" className="block text-sm font-medium text-gray-700 mb-1">
                                    License Plate Number *
                                </label>
                                <input
                                    type="text"
                                    id="license_plate"
                                    value={data.license_plate}
                                    onChange={(e) => setData('license_plate', e.target.value.toUpperCase())}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                    placeholder="e.g., ABC1234"
                                    required
                                />
                                <InputError message={errors.license_plate} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                    Registration Status *
                                </label>
                                <select
                                    id="status"
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                >
                                    <option value="active">Active</option>
                                    <option value="expired">Expired</option>
                                    <option value="suspended">Suspended</option>
                                    <option value="transferred">Transferred</option>
                                </select>
                                <InputError message={errors.status} className="mt-1" />
                            </div>
                        </div>
                    </div>

                    {/* Owner Information */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">👤 Owner Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="owner_name" className="block text-sm font-medium text-gray-700 mb-1">
                                    Owner Name *
                                </label>
                                <input
                                    type="text"
                                    id="owner_name"
                                    value={data.owner_name}
                                    onChange={(e) => setData('owner_name', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Full legal name"
                                    required
                                />
                                <InputError message={errors.owner_name} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="owner_email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="owner_email"
                                    value={data.owner_email}
                                    onChange={(e) => setData('owner_email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="owner@example.com"
                                    required
                                />
                                <InputError message={errors.owner_email} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="owner_phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="owner_phone"
                                    value={data.owner_phone}
                                    onChange={(e) => setData('owner_phone', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="(555) 123-4567"
                                />
                                <InputError message={errors.owner_phone} className="mt-1" />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="owner_address" className="block text-sm font-medium text-gray-700 mb-1">
                                    Address *
                                </label>
                                <textarea
                                    id="owner_address"
                                    value={data.owner_address}
                                    onChange={(e) => setData('owner_address', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Complete address including street, city, state, and zip code"
                                    required
                                />
                                <InputError message={errors.owner_address} className="mt-1" />
                            </div>
                        </div>
                    </div>

                    {/* Registration Information */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">📅 Registration Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="registration_date" className="block text-sm font-medium text-gray-700 mb-1">
                                    Registration Date *
                                </label>
                                <input
                                    type="date"
                                    id="registration_date"
                                    value={data.registration_date}
                                    onChange={(e) => setData('registration_date', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <InputError message={errors.registration_date} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="expiration_date" className="block text-sm font-medium text-gray-700 mb-1">
                                    Expiration Date *
                                </label>
                                <input
                                    type="date"
                                    id="expiration_date"
                                    value={data.expiration_date}
                                    onChange={(e) => setData('expiration_date', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <InputError message={errors.expiration_date} className="mt-1" />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                                    Additional Notes
                                </label>
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Any additional information about this registration..."
                                />
                                <InputError message={errors.notes} className="mt-1" />
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-between pt-6">
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={handleDelete}
                        >
                            🗑️ Delete Registration
                        </Button>
                        <div className="space-x-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => window.history.back()}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : '💾 Save Changes'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </AppShell>
    );
}