<?php

    defined('BASEPATH') OR exit('No direct script access allowed');

    class Logs_mod extends CI_Model {
        
        public function __construct() {
            parent::__construct();
        }

        public function index()
        {
            
        }

        public function get_employees() {
            $this->db->select('emprec.idnum, emprec.has_photo, emprec.pic');
            $this->db->select("CONCAT(emprec.lname, ', ' ,  emprec.fname, if(emprec.mname != NULL OR emprec.mname != '', CONCAT(' ', SUBSTRING(emprec.mname, 1, 1), '.'), '')) AS empname");
            $this->db->from('emprec');
            $this->db->order_by('emprec.lname');

            $query = $this->db->get();
            return $query->result();
        }

        public function get_todays_logs() {
            $office = $this->input->get('office');
            $today = date('Y-m-d');

            $this->db->select('logs.id, logs.idno, emprec.lname, emprec.fname, emprec.mname, emprec.gender, emprec.age');
            $this->db->select('emprec.address, emprec.contactno, emprec.department, emprec.emptype, emprec.has_photo, emprec.pic,office');
            $this->db->select('logs.timein_am, logs.timeout_am, logs.timein_pm, logs.timeout_pm');
            $this->db->from('logs');
    
            $this->db->join('emprec', 'logs.idno = emprec.idnum');
            $this->db->where('logs.office', 'DTR');
            $this->db->where('DATE(logs.date_log)', $today);
            $this->db->order_by('logs.date_updated', 'DESC');
        
            //return $this->db->get_compiled_select();
            
            $query = $this->db->get();
            
            return $query->result();
        }

        public function get_estatus_by_etype() {
            $emp_status = $this->input->get('emp_status');

            $this->db->select('emprec.estatus');
            $this->db->where('emprec.emptype', strtoupper($emp_status));
            $this->db->group_by('emprec.estatus');
            $this->db->order_by('emprec.estatus');
            $query = $this->db->get('emprec');
            
            return $query->result();
        }

        public function get_all_todays_logs() { // not dtr function
            $today = date('Y-m-d');

            $this->db->select('tracer_logs.id, tracer_logs.idno, master_records.lname, master_records.fname, master_records.mname, master_records.gender, master_records.age');
            $this->db->select('master_records.address, master_records.contactno, master_records.department, master_records.emptype, tracer_logs.office');
            $this->db->select('CONVERT(tracer_logs.time_logged, DATETIME) as time_logged');
            $this->db->from('tracer_logs');
            $this->db->join('master_records', 'master_records.idnum = tracer_logs.idno');
            $this->db->where('DATE(tracer_logs.date_log)', $today);
            $this->db->where('tracer_logs.office !=', 'DTR');
            $this->db->order_by('master_records.lname', 'ASC');
            $query = $this->db->get();
            
            return $query->result();
        }

        public function generate_dtr() {
            $roster = $this->input->get('roster');
            $fromDate = $this->input->get('fromDate');
            $toDate = $this->input->get('toDate');
            $employee = $this->input->get('employee');
            $empStatus = explode(',',$this->input->get('empStatus'));
            
            $this->db->select('logs.id, logs.idno, emprec.lname, emprec.fname, emprec.mname, emprec.gender, emprec.age');
            $this->db->select('emprec.address, emprec.contactno, emprec.department, emprec.emptype, logs.office');
            $this->db->select('logs.timein_am, logs.timeout_am, logs.timein_pm, logs.timeout_pm, DATE(logs.date_log) as date_log');
            $this->db->from('logs');
            $this->db->join('emprec', 'emprec.idnum = logs.idno');
            $this->db->where('logs.office', 'DTR');

            if ($roster != 'undefined' && $roster != 'Individual') {
                $this->db->group_start();

                $this->db->where('emprec.emptype', $roster);
                if ($empStatus != 'undefined') $this->db->where_in('emprec.estatus', $empStatus);
            
                $this->db->group_end();
            }

            $this->db->where('DATE(logs.date_log) >=', $fromDate);
            $this->db->where('DATE(logs.date_log) <=', $toDate);

            if ($roster === 'Individual') {
                $this->db->group_start();
                $this->db->where('emprec.idnum', $employee);
                // $this->db->or_like('emprec.lname', $employee);
                // $this->db->or_like('emprec.fname', $employee);
                $this->db->group_end();
            } 
            
            $this->db->order_by('DATE(logs.date_log) ASC, emprec.lname ASC');


            //return $this->db->get_compiled_select();
            $query = $this->db->get();
            
            return $query->result();
        }

        public function delete_dtr_by_id() {
            $dtr_id = $this->input->get('id');

            $this->db->where('id', $dtr_id);
            $this->db->delete('logs');

            if ($this->db->affected_rows() > 0) {
                $result['status'] = '200';
                $result['ok'] = 'true';
                $result['statusText'] = 'Successful';
            } else {
                $result['status'] = '200';
                $result['ok'] = 'false';
                $result['statusText'] = 'Unsuccessful';
            }

            return $result;
        }
    }

/* End of file Logs_mod.php */

?>
