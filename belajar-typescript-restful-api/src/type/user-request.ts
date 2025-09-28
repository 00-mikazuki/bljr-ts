import { User } from "@prisma/client";
import { Request } from "express";

export interface UserRequest extends Request {
  user?: User;
} // digunakan untuk menambahkan properti user ke objek Request dari Express, sehingga kita dapat mengakses informasi pengguna yang telah diautentikasi di dalam rute atau middleware.