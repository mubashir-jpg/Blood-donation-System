<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\usercontroller;
use App\Http\Controllers\admincontroller;
use App\Http\Controllers\Requestcontroller;
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('register', [usercontroller::class, 'register']);
Route::post('login', [usercontroller::class, 'login']);

Route::middleware('auth:api')->group( function(){
 Route::get('admindashborad', [UserController::class, 'admindashborad']);

Route::get('/getdata', [usercontroller::class, 'getdata']);

Route::post('/bloodrequest', [UserController::class, 'bloodrequest']);
    Route::get('/donor', [UserController::class, 'donor']);
   Route::post('/donate', [userController::class, 'donate']);
   Route::post('/logout', [usercontroller::class, 'logout']);
   Route::get('/donordashborad', [usercontroller::class, 'donordashborad']);
   Route::Get('/donatores', [usercontroller::class, 'donatores']);

   Route::get('/donationdata', [usercontroller::class, 'donationdata']);
   Route::get('/requestdata', [usercontroller::class, 'requestdata']);
   Route::get('/tabledata', [usercontroller::class, 'tabledata']);

   Route::get('/singledata/{id}', [usercontroller::class, 'singledata']);
   Route::get('/donorget/{id}', [usercontroller::class, 'donorget']);
   Route::get('/compatible-donors/{bloodgroup}', [UserController::class, 'compatibleDonors']);
Route::post('/assign-donor', [userController::class, 'assignDonor']);

});
   


