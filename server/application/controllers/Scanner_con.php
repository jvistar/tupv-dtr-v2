<?php

    defined('BASEPATH') OR exit('No direct script access allowed');

    class Scanner_con extends CI_Controller {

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

            $this->load->model('Scanner_mod');
        }

        public function check_id() {
            $data = $this->Scanner_mod->check_id();

            echo json_encode($data);
        }

        public function save_log() {
            $data = $this->Scanner_mod->save_log();

            echo json_encode($data);
        }

        public function save_scanned_qr() {
            $data = $this->Scanner_mod->save_scanned_qr();
            
            echo json_encode($data);
        }
    }

/* End of file Scanner_con.php */

?>