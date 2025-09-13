<?php
    
    defined('BASEPATH') OR exit('No direct script access allowed');
    
    class Dtr_printing_mod extends CI_Model {
        public function __construct() {
            parent::__construct();
        }

        public function index() {
			$this->db->select('id');
			$this->db->from('dtr_printing_incharges');
			$this->db->group_by('id');
			$ids = $this->db->get()->result();

			$data = array();
			foreach($ids as $obj) {
				$this->db->select("idnum, CONCAT(lname, ', ' ,  fname, if(mname != NULL OR mname != '', CONCAT(' ', SUBSTRING(mname, 1, 1), '.'), '')) AS empname");
				$this->db->from('dtr_printing_incharges');
				$this->db->where('id', $obj->id);
				$this->db->group_by('idnum, lname, fname, mname');
				$personnel = $this->db->get()->result();

				$this->db->select('dep_code, dep_name');
				$this->db->from('dtr_printing_incharges');
				$this->db->where('id', $obj->id);
				$this->db->group_by('dep_code, dep_name');
				$departments = $this->db->get()->result();
				
				$data[$obj->id]['personnel'] = $personnel;
				$data[$obj->id]['departments'] = $departments;
			}

			$result['status'] = '200';
            $result['ok'] = true;
            $result['statusText'] = 'Successful';
			$result['data'] = $data;

            return $result;
        }

		public function save_printing_personnel() {
			$data = json_decode($this->input->raw_input_stream, true);

			$data = array(
                'personnel_ids' => $data['personnel_ids'],
                'departments_ids' => $data['departments_ids'],
            );

            if ($this->db->insert('dtr_printing', $data)) {
                $result['status'] = '200';
                $result['ok'] = true;
                $result['statusText'] = 'DTR Printing Personnel successfully saved.';
            } else {
                $result['status'] = '500';
                $result['ok'] = false;
                $result['statusText'] = 'Unable to save data.';
            }

            return $result;
		}

		public function unassigned_departments() {
			$this->db->select('departments.dep_name');
			$this->db->from('departments');
			$this->db->join('dtr_printing', 'FIND_IN_SET(departments.id, dtr_printing.departments_ids)', 'left');
			$this->db->where('dtr_printing.departments_ids IS NULL');
			$query = $this->db->get();

			$data = $query->result();

			$result['status'] = 200;
			$result['ok'] = true;
			$result['statusText'] = 'List of Unassigned Departments.';
			$result['data'] = $data;

			return $result;
		}
    }

?>
