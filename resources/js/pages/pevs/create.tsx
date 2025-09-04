import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import InputError from '@/components/input-error';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        make: '',
        model: '',
        year: '',
        vin: '',
        license_plate: '',
        owner_name: '',
        owner_address: '',
        owner_email: '',
        owner_phone: '',
        registration_date: new Date().toISOString().split('T')[0],
        expiration_date: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('pevs.store'));
    };

    // Set default expiration date to 1 year from registration date
    const handleRegistrationDateChange = (date: string) => {
        setData('registration_date', date);
        if (date) {
            const regDate = new Date(date);
            regDate.setFullYear(regDate.getFullYear() + 1);
            setData('expiration_date', regDate.toISOString().split('T')[0]);
        }
    };

    return (
        <AppShell>
            <Head title="Register New PEV" />
            
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">🚗➕ Register New PEV</h1>
                    <p className="text-gray-600 mt-2">Add a new Personal Electric Vehicle to your registrations</p>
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

                            <div className="md:col-span-2">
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
                                    onChange={(e) => handleRegistrationDateChange(e.target.value)}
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
                    <div className="flex justify-end space-x-4 pt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Registering...' : '✅ Register PEV'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppShell>
    );
}