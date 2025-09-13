<?php
    
defined('BASEPATH') OR exit('No direct script access allowed');

class Auth_mod extends CI_Model {
	public function __construct() {
		parent::__construct();
	}

	public function check_uname($un) {
		$this->db->select('users.uname, users.userid');
        $this->db->from('users');
        $this->db->where('users.uname', $un);
		$query = $this->db->get();
		
		if ($query->num_rows() > 0) {
			$account['exist'] = true;
			$account['data'] = $query->row();
			return $account;
		}

		return false;
	}

	public function get_password($un) {
		$this->db->select('users.uname, users.pass');
        $this->db->from('users');
        $this->db->where('users.uname', $un);
		$query = $this->db->get();
		
		if ($query->num_rows() > 0) {
			return $query->row();
		}

		return false;
	}

	public function auth() {
		$input = json_decode($this->input->raw_input_stream, true);

		$un = $input['username'];
		$pw = $input['password'];

		$account = $this->check_uname($un);

		if ($account['exist']) {
			$row = $this->get_password($un);
			
			if (password_verify($pw, $row->pass)) {

				$detail = $this->get_user_detail($account['data']->userid);

				$result['status'] = '200';
				$result['ok'] = true;
				$result['data'] = $detail;
				$result['statusText'] = 'Login Success!';
			} else {
				if ($row->pass == null) {
					if ($un == $pw) {
						$result['status'] = '200';
						$result['ok'] = true;
						$result['statusText'] = 'Login Success!';
					} else {
						$result['status'] = '200';
						$result['ok'] = false;
						$result['statusText'] = 'Invalid Password!';
					}
				} else {
					$result['status'] = '200';
					$result['ok'] = false;
					$result['statusText'] = 'Invalid Password!';
				}
			}
			
		} else {
			$result['status'] = '200';
			$result['ok'] = false;
			$result['statusText'] = 'Username not found!';
		}

		return $result;
	}

	public function get_user_detail($userid) {
		$this->db->select('emprec.id,  emprec.idnum,  emprec.fname,  emprec.lname,  emprec.mname,  emprec.suffix');
		$this->db->select('emprec.gender,  emprec.age, emprec.address,  emprec.contactno,  emprec.emptype');
		$this->db->select('emprec.department,  emprec.estatus,  emprec.rank,  emprec.has_photo');
		$this->db->select('users.userid, users.uname, users.level');
        $this->db->from('emprec');
		$this->db->join('users', 'emprec.id = users.userid');
        $this->db->where('emprec.id', $userid);
		$query = $this->db->get();

		if ($query->num_rows() > 0) {
			return $query->row();
		}

		return [];
	}
}

?>
