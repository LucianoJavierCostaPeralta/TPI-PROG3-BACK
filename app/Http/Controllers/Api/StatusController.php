<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class StatusController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'app' => config('app.name'),
            'status' => 'ok',
            'message' => 'API de Laravel respondiendo correctamente.',
            'timestamp' => now()->toIso8601String(),
        ]);
    }
}
