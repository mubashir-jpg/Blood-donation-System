<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up(): void
    {
        Schema::create('bloodrequests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained('registers')->onDelete('cascade');
            $table->string('patientname');
            $table->string('hospitalname');
            $table->string('bloodgroup');
            $table->string('city');
            $table->string('notes');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bloodrequests');
    }
};
