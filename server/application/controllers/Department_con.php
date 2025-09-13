<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Department_con extends CI_Controller {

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
    
            $this->load->model('Department_mod');
        }

        public function get_departments() {
            $data = $this->Department_mod->get_departments();

            echo json_encode($data);
        }

        public function save_new_department() {
            $data = $this->Department_mod->save_new_department();

            echo json_encode($data);
        }
        
        public function update_department() {
            $data = $this->Department_mod->update_department();

            echo json_encode($data);
        }

        public function delete_departments() {
            $data = $this->Department_mod->delete_departments();

            echo json_encode($data);
        }
    
    }
    
    /* End of file Dtr_adjustments_con.php */
    
?>