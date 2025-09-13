<?php

defined('BASEPATH') OR exit('No direct script access allowed');

class Employee_mod extends CI_Model {
    public function __construct() {
        parent::__construct();
    }

    public function index() {
        $this->db->select("emprec.id, emprec.idnum, emprec.lname, emprec.fname, emprec.mname, emprec.suffix, CONCAT(emprec.lname, ', ', emprec.fname, ' ', SUBSTR(emprec.mname, 1, 1), IF(emprec.mname IS NULL, '', '.')) AS name, emprec.contactno, emprec.emptype, emprec.estatus, emprec.has_photo, emprec.pic,departments.id as dep_id, departments.dep_code as department, departments.dep_name, positions.id as rank_id, positions.title as rank");
        $this->db->from('emprec');
		$this->db->join('departments', 'departments.id = emprec.department', 'left');
		$this->db->join('positions', 'positions.id = emprec.rank', 'left');
        $this->db->order_by('lname');
        $query = $this->db->get();
		//$query = $this->db->get_compiled_select();
        
        return $query->result();
		//return $query;
    }

	public function check_employee_id($emp_id) {
		$this->db->select("*");
        $this->db->from('emprec');
        $this->db->where('idnum', $emp_id);
		$query = $this->db->get();
        //$query = $this->db->get_compiled_select();
		
		if ($query->num_rows() > 0) {
			return true;
		}

		return false;
	}

	public function save_new_employee() {
		$_POST = json_decode($this->input->raw_input_stream, true);
        
		$d = $this->input->post('department');


		$idnum = strtoupper($this->input->post('idnum'));
		$lname = strtoupper($this->input->post('lname'));
		$fname = strtoupper($this->input->post('fname'));
		$mname = strtoupper($this->input->post('mname'));
		$suffix = strtoupper($this->input->post('suffix'));
		$contactno = strtoupper($this->input->post('contactno'));
		$emptype = strtoupper($this->input->post('position'));
		$estatus = strtoupper($this->input->post('status'));
		$rank = strtoupper($this->input->post('rank'));
		$department = $d['id'];
		$photo = $this->input->post('photo');
		$has_photo = 0;
		$parts = '';
		$imageparts = '';
		$imagetype = '';
		$imagebase64 = '';
		$upload_path = './uploads/photos/';
		$file_name = '';

		if ($photo != null) {
			$has_photo = 1;
			$parts = explode(";base64,", $photo['base64']);
			$imageparts   = explode("image/", @$parts[0]);
			$imagetype    = $imageparts[1];
			$imagebase64  = base64_decode($parts[1]);
			$file_name = $idnum.'.'.$imagetype;

			file_put_contents($upload_path.$file_name, $imagebase64);
		}


		$idnum_exist = $this->check_employee_id($idnum);
		
		if ($idnum_exist) {
			$result['status'] = '200';
			$result['ok'] = true;
			$result['statusText'] = null;
			$result['data'] = "ID Number already exist. Please enter new ID Number.";

			return $result;
		}

		$emp_data = array(
			'idnum' => $idnum,
			'lname' => $lname,
			'fname' => $fname,
			'mname' => $mname,
			'suffix' => $suffix,
			'contactno' => $contactno,
			'emptype' => $emptype,
			'estatus' => $estatus,
			'rank' => $rank,
			'department' => $department,
			'has_photo' => $has_photo,
			'pic' => $file_name
		);
		
		if ($this->db->insert('emprec', $emp_data)) {
			
			

			$result['status'] = '200';
			$result['ok'] = true;
			$result['statusText'] = 'Successful';
		} else {
			$result['status'] = '500';
			$result['ok'] = 'false';
			$result['statusText'] = 'UnSuccessful';
		}

		return $result;


	}

	public function update_employee() {
		$_POST = json_decode($this->input->raw_input_stream, true);
        
		$d = $this->input->post('department');

		$id = $this->input->post('id');
		$idnum = strtoupper($this->input->post('idnum'));
		$lname = strtoupper($this->input->post('lname'));
		$fname = strtoupper($this->input->post('fname'));
		$mname = strtoupper($this->input->post('mname'));
		$suffix = strtoupper($this->input->post('suffix'));
		$contactno = strtoupper($this->input->post('contactno'));
		$emptype = strtoupper($this->input->post('position'));
		$estatus = strtoupper($this->input->post('status'));
		$rank = $this->input->post('rank');
		$department = $d['id'];
		$photo = $this->input->post('photo');
		$has_photo = strtoupper($this->input->post('has_photo'));
		$parts = '';
		$imageparts = '';
		$imagetype = '';
		$imagebase64 = '';
		$upload_path = './uploads/photos/';
		$file_name = strtoupper($this->input->post('pic'));

		if ($photo != null) {
			$has_photo = 1;
			$parts = explode(";base64,", $photo['base64']);
			$imageparts   = explode("image/", @$parts[0]);
			$imagetype    = $imageparts[1];
			$imagebase64  = base64_decode($parts[1]);
			$file_name = $idnum.'.'.$imagetype;

			file_put_contents($upload_path.$file_name, $imagebase64);
		}

		$emp_data = array(
			'idnum' => $idnum,
			'lname' => $lname,
			'fname' => $fname,
			'mname' => $mname,
			'suffix' => $suffix,
			'contactno' => $contactno,
			'emptype' => $emptype,
			'estatus' => $estatus,
			'rank' => $rank,
			'department' => $department,
			'has_photo' => $has_photo,
			'pic' => $file_name
		);

		$this->db->where('id', $id);
		if ($this->db->update('emprec', $emp_data)) {
			

			$result['status'] = '200';
			$result['ok'] = true;
			$result['statusText'] = 'Successful';
		} else {
			$result['status'] = '500';
			$result['ok'] = 'false';
			$result['statusText'] = 'UnSuccessful';
		}

		return $result;
	}

	public function delete_employee() {
		$ids = json_decode($this->input->raw_input_stream, true);

		$this->db->trans_start();
            for ($i = 0; $i < count($ids); $i++) {
                $this->db->where('id', $ids[$i]);
                $this->db->delete('emprec');    
            }
		$this->db->trans_complete();

		$result['status'] = 200;
		$result['ok'] = true;
		$result['statusText'] = 'Employee record was successfully deleted.';
		$result['data'] = $ids;

		return $result;
	}
}

?>
