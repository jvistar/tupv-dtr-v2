import { DepartmentInterface } from "./department-interface";

export interface EmployeeInterface {
  id: number;
  idnum: string;
  fname: string;
  lname: string;
  mname: string;
  suffix: string;
  gender: string;
  age: number;
  address: string;
  contactno: string;
  emptype: string;
  dep_id: number;
  department: DepartmentInterface;
  estatus: string;
  rank: string;
  rank_id: number;
  img: string;
  has_photo: number;
  photo: boolean;
  pic: string;
}
