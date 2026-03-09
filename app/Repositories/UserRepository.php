<?php

namespace App\Repositories;

use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class UserRepository
{
    public function paginate(int $perPage = 10): LengthAwarePaginator
    {
        return User::with(['roles' => fn($query) => $query->whereNot('name', 'Super Admin')])
            ->whereHas('roles', fn($query) => $query->whereNot('name', 'Super Admin'))
            ->whereNot('id',auth()->id())
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function find(int $id): ?User
    {
        return User::with(['roles' => fn($query) => $query->whereNot('name', 'Super Admin')])
            ->whereHas('roles', fn($query) => $query->whereNot('name', 'Super Admin'))
            ->find($id);
    }

    public function create(array $data): User
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
            'status' => $data['status'],
        ]);

        if (isset($data['role'])) {
            $user->syncRoles([$data['role']]);
        }

        return $user->fresh('roles');
    }

    public function update(User $user, array $data): User
    {
        $user->fill([
            'name' => $data['name'] ?? $user->name,
            'email' => $data['email'] ?? $user->email,
            'status' => $data['status'] ?? $user->status,
        ]);

        if (!empty($data['password'])) {
            $user->password = $data['password'];
        }

        $user->save();

        if (isset($data['role'])) {
            $user->syncRoles([$data['role']]);
        }

        return $user->fresh('roles');
    }

    public function delete(User $user): void
    {
        $user->delete();
    }
}

