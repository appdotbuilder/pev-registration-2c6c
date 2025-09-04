<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePevRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'make' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'vin' => 'required|string|size:17|unique:pevs,vin',
            'license_plate' => 'required|string|max:20|unique:pevs,license_plate',
            'owner_name' => 'required|string|max:255',
            'owner_address' => 'required|string',
            'owner_email' => 'required|email|max:255',
            'owner_phone' => 'nullable|string|max:20',
            'registration_date' => 'required|date',
            'expiration_date' => 'required|date|after:registration_date',
            'notes' => 'nullable|string',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'make.required' => 'Vehicle make is required.',
            'model.required' => 'Vehicle model is required.',
            'year.required' => 'Manufacturing year is required.',
            'year.min' => 'Manufacturing year must be 1900 or later.',
            'year.max' => 'Manufacturing year cannot be more than one year in the future.',
            'vin.required' => 'Vehicle Identification Number (VIN) is required.',
            'vin.size' => 'VIN must be exactly 17 characters.',
            'vin.unique' => 'This VIN is already registered.',
            'license_plate.required' => 'License plate number is required.',
            'license_plate.unique' => 'This license plate is already registered.',
            'owner_name.required' => 'Owner name is required.',
            'owner_address.required' => 'Owner address is required.',
            'owner_email.required' => 'Owner email is required.',
            'owner_email.email' => 'Please provide a valid email address.',
            'registration_date.required' => 'Registration date is required.',
            'expiration_date.required' => 'Expiration date is required.',
            'expiration_date.after' => 'Expiration date must be after the registration date.',
        ];
    }
}