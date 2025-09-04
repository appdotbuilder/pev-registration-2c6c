import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    return (
        <>
            <Head title="PEV Registration System" />
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
                <div className="container mx-auto px-4 py-16">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="mb-6">
                            <span className="text-6xl">🚗⚡</span>
                        </div>
                        <h1 className="text-5xl font-bold text-gray-900 mb-4">
                            PEV Registration System
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            The comprehensive platform for Personal Electric Vehicle owners to 
                            manage registrations, track ownership, and maintain compliance.
                        </p>
                    </div>

                    {/* Main Features */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">📝</div>
                            <h3 className="text-xl font-semibold mb-3">Vehicle Registration</h3>
                            <p className="text-gray-600">
                                Register your PEV with complete vehicle details, owner information, 
                                and registration dates. Keep all documentation in one place.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">🔄</div>
                            <h3 className="text-xl font-semibold mb-3">Update Information</h3>
                            <p className="text-gray-600">
                                Easily update your vehicle information, owner details, and 
                                registration status whenever changes occur.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">🔍</div>
                            <h3 className="text-xl font-semibold mb-3">Vehicle Search</h3>
                            <p className="text-gray-600">
                                Search for registered PEVs by make, model, VIN, or license plate. 
                                Verify registration status instantly.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">📊</div>
                            <h3 className="text-xl font-semibold mb-3">Registration Dashboard</h3>
                            <p className="text-gray-600">
                                View all your registered vehicles, track expiration dates, 
                                and manage renewals from a central dashboard.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-semibold mb-3">Ownership Transfer</h3>
                            <p className="text-gray-600">
                                Facilitate seamless ownership transfers with complete 
                                documentation and automatic record updates.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                            <div className="text-4xl mb-4">⚡</div>
                            <h3 className="text-xl font-semibold mb-3">Compliance Tracking</h3>
                            <p className="text-gray-600">
                                Stay compliant with expiration alerts, status tracking, 
                                and automated renewal reminders.
                            </p>
                        </div>
                    </div>

                    {/* Key Benefits */}
                    <div className="bg-white rounded-lg shadow-xl p-8 mb-16">
                        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Our System?</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">✅</span>
                                    <div>
                                        <h4 className="font-semibold">Complete Vehicle Records</h4>
                                        <p className="text-gray-600">Store all vehicle details, from VIN to registration dates</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">🔒</span>
                                    <div>
                                        <h4 className="font-semibold">Secure & Private</h4>
                                        <p className="text-gray-600">Your data is protected with enterprise-grade security</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">📱</span>
                                    <div>
                                        <h4 className="font-semibold">Mobile Friendly</h4>
                                        <p className="text-gray-600">Access your registrations from any device, anywhere</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">🚀</span>
                                    <div>
                                        <h4 className="font-semibold">Fast & Efficient</h4>
                                        <p className="text-gray-600">Quick registration process and instant updates</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">📈</span>
                                    <div>
                                        <h4 className="font-semibold">Comprehensive Tracking</h4>
                                        <p className="text-gray-600">Monitor all aspects of your vehicle registrations</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="text-2xl">💬</span>
                                    <div>
                                        <h4 className="font-semibold">24/7 Support</h4>
                                        <p className="text-gray-600">Get help whenever you need it</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call to Actions */}
                    <div className="text-center space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Ready to Manage Your PEV Registrations?
                        </h2>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/register">
                                <Button size="lg" className="w-full sm:w-auto px-8 py-4 text-lg">
                                    Create Account
                                </Button>
                            </Link>
                            <Link href="/login">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 py-4 text-lg">
                                    Sign In
                                </Button>
                            </Link>
                        </div>
                        <div className="mt-8">
                            <Link href="/search" className="text-blue-600 hover:text-blue-800 underline">
                                🔍 Search Public PEV Registry
                            </Link>
                        </div>
                    </div>

                    {/* Sample Dashboard Preview */}
                    <div className="mt-16">
                        <div className="bg-gray-100 rounded-lg p-8">
                            <h3 className="text-2xl font-bold mb-6 text-center">Sample Dashboard Preview</h3>
                            <div className="bg-white rounded-lg shadow-lg p-6">
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-blue-600">3</div>
                                        <div className="text-sm text-gray-600">Total PEVs</div>
                                    </div>
                                    <div className="bg-green-50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-green-600">2</div>
                                        <div className="text-sm text-gray-600">Active</div>
                                    </div>
                                    <div className="bg-yellow-50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-yellow-600">1</div>
                                        <div className="text-sm text-gray-600">Expiring Soon</div>
                                    </div>
                                    <div className="bg-red-50 rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-red-600">0</div>
                                        <div className="text-sm text-gray-600">Expired</div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                        <span className="font-medium">2023 Tesla Model 3</span>
                                        <span className="text-green-600 text-sm">Active</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                        <span className="font-medium">2022 BMW i4</span>
                                        <span className="text-green-600 text-sm">Active</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                        <span className="font-medium">2021 Nissan Leaf</span>
                                        <span className="text-yellow-600 text-sm">Expires in 15 days</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}