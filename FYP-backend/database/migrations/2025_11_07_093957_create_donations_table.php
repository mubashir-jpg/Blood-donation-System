<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('donations', function (Blueprint $table) {
            $table->id();

            // Make sure type matches donors.id
            $table->unsignedBigInteger('donor_id');

            $table->string('PatientName');
            $table->string('hospitalname');
            $table->string('bloodgroup');
            $table->date('date');
            $table->string('status');
            $table->text('notes')->nullable();
            $table->timestamps();

            // Add foreign key separately
            $table->foreign('donor_id')->references('id')->on('donation')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('donations');
    }
};
