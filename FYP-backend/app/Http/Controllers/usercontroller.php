<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\register;
use App\Models\bloodrequest;
use App\Models\donation;
class usercontroller extends Controller
{
    public function register(Request $request) {
        $vialodation = $request->validate(
            [
                'name' => 'required|string|max:50',
                'email' => 'required|string|unique:registers|max:100',
                'password' => 'required|string|min:8|max:244',    
                'city' => 'required|string|max:50',
                 'role' => 'required|string|in:user,donor,admin'

            ]
        );

        $user  = register::create(
        [
                'name' =>$request->name,
            'email' =>$request->email,
            'password'=> bcrypt($request->password),
            'city' => $request->city,
            'role' => $request->role,
        ]
        );
        if(!$user){
            return response()->json(
                [
                    'error' => 'account not created'
                ]
            );

        }

        return response()->json(
            [
                'message' => 'account created'
            ]
        );
    }

  
 public function login(Request $request)
{
    // Validate input
    $request->validate([
        'email' => 'required|email',
        'password' => 'required|string',
    ]);

    $credentials = $request->only('email', 'password');
    if (!$token = auth()->attempt($credentials)) {
        return response()->json([
            'error' => 'Incorrect email or password'
        ], 401);
    }
    $user = auth()->user();
    $role = auth()->user()->role;
   
    return response()->json([
        'token' => $token,
        'token_type' => 'bearer',
        'expires_in' => auth()->factory()->getTTL() * 60,
        'user' => $user,
        'role' => $role
    ]);
}

public function donator(Request $request)
{
   
    $validation = $request->validate([
        // 'request_id' => 'required|exists:registers,id',
        'donator_id' => 'required|exists:bloodrequests,id',
        'donation_date' => 'required|date',
        'status' => 'required|string'
    ]);

    
    $donation =  donation::create([
        'request_id' => $request->request_id,
        // 'donator_id' => $request->donator_id,
        'donation_date' => $request->donation_date,
        'status' => $request->status
    ]);


    if (!$donation) {
        return response()->json([
            'error' => 'Blood donation failed'
        ], 401);
    }

    return response()->json([
        'message' => 'Donation request sent successfully',
        'data' => $donation
    ]);
}
public function donate(Request $request)
{
    // Validate inputs
    $request->validate([
        'patient_name'  => 'required|string|max:100',
        'hospital_name' => 'required|string|max:244',
        'blood_group'   => 'required|string|max:4',
        'donation_date' => 'required|date',
        'notes'         => 'nullable|string|max:200',
    ]);

    // Save donation
    $donation = donation::create([
        'donor_id'     => auth()->id(),   
        'PatientName'  => $request->patient_name,   // FIXED
        'hospitalname' => $request->hospital_name,  // FIXED
        'bloodgroup'   => $request->blood_group,    // FIXED
        'date'         => $request->donation_date,  // FIXED (matches DB column)
        'status'       => "Pending",
        'notes'        => $request->notes
    ]);

    return response()->json([
        'message' => 'Donation request submitted successfully',
        'data'    => $donation
    ]);
}
  public function logout()
    {
        auth()->logout();

        return response()->json(['message' => 'Successfully logged out']);
    }
    public function getdata(){
        $user = bloodrequest::all();
        return response()->json(
            [
                $user
            ]
        );
    }

public function donatores(){
    $users = Donation::all();
    return response()->json($users);
}


public function donordashborad ()
{
    $userdata = register::with('donations')->get();
 return response()->json([$userdata]);
}


public function donationdata(){
    $user = Donation::all();
   

    return response()->json(
        [
            $user
           
        ]
    );
    
}
public function requestdata(){
   $data = bloodrequest::all();  

   return response()->json(
    [
        $data
    ]
   );
}
public function tabledata()
{
    $donations = donation::all();
    $requests = bloodrequest::all();

    return response()->json([
        'donations' => $donations,
        'requests' => $requests
    ]);
}
  public function singledata ($id)
  {
 $user = bloodrequest::find($id);
 if(!$user){
    return response()->json(
        [
            'error' => 'user not fund'
        ]
    );
 }
     
 
    return response()->json(
        $user
    );
    
  }

  public function donorget($id){
    $user = donation::find($id);
    if(!$user){
        return response()->json(
            [
              'error' => 'user not dound'
            ]
        );

    }

    
     return  $user;
}
public function bloodrequest(Request $request)
{
    $request->validate([
        'patientname'   => 'required|string',
        'hospitalname'  => 'required|string',
        'bloodgroup'    => 'required|string',
        'city'          => 'required|string',
        'notes'         => 'nullable|string'
    ]);

    $user = bloodrequest::create([
        'request_id'    => auth()->user()->id, // fixed
        'patientname'   => $request->patientname,
        'hospitalname'  => $request->hospitalname,
        'bloodgroup'    => $request->bloodgroup,
        'city'          => $request->city,
        'notes'         => $request->notes
    ]);

    return response()->json([
        'message' => 'Data submitted successfully',
        'data' => $user
    ]);
}

}



