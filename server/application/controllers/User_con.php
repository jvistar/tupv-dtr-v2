<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class User_con extends CI_Controller {
	public function __construct(){
		if (isset($_SERVER['HTTP_ORIGIN'])) {
			header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
			header('Access-Control-Allow-Credentials: true');
			header('Access-Control-Max-Age: 86400');    // cache for 1 day
		}
		
		if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {

			if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
				header("Access-Control-Allow-Methods: GET, POST, OPTIONS");         

			if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
				header("Access-Control-Allow-Headers:  {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");

			exit(0);
		}
 
		parent::__construct();

		$this->load->model('User_mod');
	}

	public function index() {
		$data = $this->User_mod->index();

		echo json_encode($data);
	}

	public function get_users() {
		$data = $this->User_mod->get_users();

		echo json_encode($data);
	}

	public function save_new_user() {
		$data = $this->User_mod->save_new_user();

		echo json_encode($data);
	}

	public function show_password() {
		$data = $this->User_mod->show_password();

		echo json_encode($data);
	}
}
?>
