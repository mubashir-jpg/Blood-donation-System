<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class register extends Model
{
    
    protected $table = 'registers';

    protected $fillable = [
        'name',
        'email',
        'password',
        'bloodgroup',
        'role',
        'city'
    ];
    // A user can make many blood requests
    public function bloodrequests()
    {
        return $this->hasMany(bloodrequest::class, 'request_id');
    }

    // A user can make many donations
    public function donations()
    {
        return $this->hasMany(donation::class, 'donor_id');
    }
}
