<?php

namespace App\Services;

use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class UserService
{
    public function __construct(
        protected UserRepository $users
    ) {
    }

    public function paginate(int $perPage = 10): LengthAwarePaginator
    {
        return $this->users->paginate($perPage);
    }

    public function findOrFail(int $id): User
    {
        $user = $this->users->find($id);

        abort_if(!$user, 404, 'User not found');

        return $user;
    }

    public function create(array $data): User
    {
        return $this->users->create($data);
    }

    public function update(int $id, array $data): User
    {
        $user = $this->findOrFail($id);

        return $this->users->update($user, $data);
    }

    public function delete(int $id): void
    {
        $user = $this->findOrFail($id);

        $this->users->delete($user);
    }
}

