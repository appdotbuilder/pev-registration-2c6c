<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TransferOwnershipRequest extends FormRequest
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
            'new_owner_name' => 'required|string|max:255',
            'new_owner_address' => 'required|string',
            'new_owner_email' => 'required|email|max:255',
            'new_owner_phone' => 'nullable|string|max:20',
            'transfer_date' => 'required|date',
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
            'new_owner_name.required' => 'New owner name is required.',
            'new_owner_address.required' => 'New owner address is required.',
            'new_owner_email.required' => 'New owner email is required.',
            'new_owner_email.email' => 'Please provide a valid email address.',
            'transfer_date.required' => 'Transfer date is required.',
        ];
    }
}