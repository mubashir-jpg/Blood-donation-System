<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class donation extends Model
{
    protected $table = 'donations';

      protected $fillable = [
    'donor_id',
    'PatientName',
    'hospitalname',
    'bloodgroup',
    'date',
    'status',
    'notes'
];

    

    // Each donation belongs to one user (the donor)
    public function register()
    {
        return $this->belongsTo(register::class, 'user_id');
    }

    // Each donation belongs to one blood request
    public function bloodrequest()
    {
        return $this->belongsTo(bloodrequest::class, 'bloodrequest_id');
    }
}
