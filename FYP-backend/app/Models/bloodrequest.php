<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class bloodrequest extends Model
{
    protected $table = 'bloodrequests';

protected $fillable = [
    'request_id',
    'patientname',
    'hospitalname',
    'bloodgroup',
    'city',
    'notes'
];

     
    public function register()
    {
        return $this->belongsTo(register::class, 'request_id');
    }
    public function donations()
    {
        return $this->hasMany(donation::class, 'donator_id');
    }
}
