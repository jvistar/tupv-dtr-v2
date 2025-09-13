<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Position_con extends CI_Controller {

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
    
            $this->load->model('Position_mod');
        }

        public function get_positions() {
            $data = $this->Position_mod->get_positions();

            echo json_encode($data);
        }

        public function save_new_position() {
            $data = $this->Position_mod->save_new_position();

            echo json_encode($data);
        }

        public function update_position() {
            $data = $this->Position_mod->update_position();

            echo json_encode($data);
        }

        public function delete_positions() {
            $data = $this->Position_mod->delete_positions();

            echo json_encode($data);
        }

		public function get_rank_by_position() {
			$data = $this->Position_mod->get_rank_by_position();

            echo json_encode($data);
		}
    
    }
    
    /* End of file Dtr_adjustments_con.php */
    
?>
