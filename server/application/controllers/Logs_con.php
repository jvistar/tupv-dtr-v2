<?php

defined('BASEPATH') OR exit('No direct script access allowed');

class Logs_con extends CI_Controller {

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

        $this->load->model('Logs_mod');
    }

    public function get_employees() {
        $data = $this->Logs_mod->get_employees();

        echo json_encode($data);
    }

    public function get_todays_logs() {
        $data = $this->Logs_mod->get_todays_logs();
        
        echo json_encode($data);
    }

    public function get_estatus_by_etype() {
        $data = $this->Logs_mod->get_estatus_by_etype();

        echo json_encode($data);
    }

    public function get_all_todays_logs() {
        $data = $this->Logs_mod->get_all_todays_logs();
        
        echo json_encode($data);
    }

    public function generate_current_dtr() {
        $data = $this->Logs_mod->generate_dtr();

        echo json_encode($data);
    }
    
    public function delete_dtr_by_id() {
        $data = $this->Logs_mod->delete_dtr_by_id();
        
        echo json_encode($data);
    }

}

/* End of file Logs_con.php */

?>