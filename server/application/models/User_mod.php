<?php

defined('BASEPATH') OR exit('No direct script access allowed');

class User_mod extends CI_Model {
	public function __construct() {
		parent::__construct();
	}

	public function index() { // get all users with user accounts
		$this->db->select("users.id, users.userid, emprec.lname, emprec.fname, emprec.mname, users.uname, users.pass, users.level, users.login,");
		$this->db->select("CONCAT(emprec.lname, ', ', emprec.fname, ' ', SUBSTR(emprec.mname, 1, 1), IF(emprec.mname IS NULL, '', '.')) AS name,");
		$this->db->select("users.active, users.created_at, users.updated_at");
		$this->db->from('users');
		$this->db->join('emprec', 'emprec.id = users.userid');
		$this->db->where('users.id != 0');
		$this->db->order_by('emprec.lname');
		$query = $this->db->get();
		
		return $query->result();
	}

	public function get_users() { //get all users without user accounts
		$this->db->select("users.userid");
		$this->db->from("users");
		$users = $this->db->get();
		
		$users_id = array();
		foreach($users->result() as $row) {
			$users_id[] = $row->userid;
		}

		$this->db->select("emprec.id, emprec.idnum, emprec.lname, emprec.fname, emprec.mname, emprec.suffix,");
		$this->db->select("CONCAT(emprec.lname, ', ', emprec.fname, ' ', SUBSTR(emprec.mname, 1, 1), IF(emprec.mname IS NULL, '', '.')) AS NAME");
		$this->db->from("emprec");
		$this->db->where_not_in("emprec.id", $users_id);
		$this->db->order_by('emprec.lname');

		$query = $this->db->get();
		
		return $query->result();
	}

	public function check_existing_user($uname) {
		$this->db->select("users.uname");
		$this->db->from("users");
		$this->db->where("uname", $uname);
		$query = $this->db->get();

		if($query->num_rows() > 0) {
			return true;
		}

		return false;
	}

	public function save_new_user() {
		$input = json_decode($this->input->raw_input_stream, true);

		
		$emp = $input['employee'];

		$pwd = password_hash($emp['idnum'], PASSWORD_ARGON2ID);
            
            $data = array(
                'userid' => $emp['id'],
				'uname' => $input['username'],
				'level' => $input['level'],
				'pass' => $pwd
            );

			if($this->check_existing_user($data['uname'])) {
				$result['status'] = 201;
                $result['ok'] = true;
                $result['statusText'] = 'Username already exists. Please try different username.';

				return $result;
			}

            if ($this->db->insert('users', $data)) {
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

	public function show_password() {
		$input =$this->input->post();
		
		$password = password_hash($input['password'], PASSWORD_BCRYPT);

		return $password;
	}
}

?>
