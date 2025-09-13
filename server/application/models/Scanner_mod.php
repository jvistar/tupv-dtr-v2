<?php

defined('BASEPATH') OR exit('No direct script access allowed');

    class Scanner_mod extends CI_Model {
        public function __construct() {
            parent::__construct();
        }

        public function check_id($idno) {
            /* $this->db->select('master_records.idnum, master_records.lname, master_records.fname, master_records.emptype, master_records.photo'); */
            $this->db->select('idnum, lname, fname, mname ,gender ,age ,address ,contactno ,department ,emptype ,has_photo AS photo, pic');
            $this->db->from('emprec');
            $this->db->where('idnum', $idno);
            $query = $this->db->get();

			if ($query->row()) {
				$row = $query->row();
				return $row;
			}
            
        
            return false;
        }


        public function save_log() {
            $_POST = json_decode($this->input->raw_input_stream, true);
            
            $id = $this->input->post('id');
            $time_logged = $this->input->post('time_logged');
            $office = $this->input->post('office');
            
            $h = date('H', strtotime($time_logged)) * 60;
            $m = date('i', strtotime($time_logged));

            $minutes = $h + $m;

            $today = date('Y-m-d', strtotime($time_logged)) ;
            $time_logged = $today . ' ' . date('H:i:s', strtotime($time_logged));
            
            $record = $this->check_id($id);

            if (!$record) {
                $result['status'] = '';
                $result['ok'] = true;
                $result['statusText'] = '0';

                return $result;
            }

            if ($office === 'DTR') {
                if ($minutes < 780) { // log-in or log-out in the morning --> b4 12pm
                    return $this->save_am_dtr($id, $time_logged, $minutes, $office, $record);
                } else { // afternoon
                    return $this->save_pm_dtr($id, $time_logged, $minutes, $office, $record);
                }
            }


            $result['status'] = '500';
            $result['ok'] = false;
            $result['statusText'] = 'Unable to log your time. Please contact System Administrator.';
            
            return $result;
        }

        public function save_am_dtr($id, $time_logged, $minutes, $office, $record) {
            $today = date('Y-m-d', strtotime($time_logged));

            $this->db->select('*');
            $this->db->from('logs');
            $this->db->where('idno', $id);
            $this->db->where('date(date_log)', $today);
            $this->db->where('office', 'DTR');
            $sql = $this->db->get();

            $row = $sql->row(); //return row only

            if ($sql->num_rows() <= 0) { //no record for the day yet
                if ($minutes >= 720) { //720 == 12pm
                    $data = array(
                        'idno' => strtoupper($id),
                        'office' => 'DTR', //strtoupper($office),
                        'timein_pm' => $time_logged
                    );
                } else {
                    $data = array(
                        'idno' => strtoupper($id),
                        'office' => 'DTR', //strtoupper($office),
                        'timein_am' => $time_logged
                    );
                }

                if ($this->db->insert('logs', $data)) {
                    $result['status'] = '200';
                    $result['ok'] = 'true';
                    $result['statusText'] = 'Successful';
                    $result['data'] = $record;
                } else {
                    $result['status'] = '500';
                    $result['ok'] = 'false';
                    $result['statusText'] = 'Unsuccessful';
                }  
            } else {
                if (($row->timeout_am == null) && ($row->timein_am != null)) {
                    $this->db->set('timeout_am', $time_logged);
                    $this->db->where('id', $row->id);
    
                    if ($this->db->update('logs')) {
                        $result['status'] = '200';
                        $result['ok'] = 'true';
                        $result['statusText'] = 'Successful';
                        $result['data'] = $record;
                    } else {
                        $result['status'] = '500';
                        $result['ok'] = 'false';
                        $result['statusText'] = 'Unsuccessful';
                    }   
                } else {
                    $this->db->set('timein_pm', $time_logged);
                    $this->db->where('id', $row->id);
    
                    if ($this->db->update('logs')) {
                        $result['status'] = '200';
                        $result['ok'] = 'true';
                        $result['statusText'] = 'Successful';
                        $result['data'] = $record;
                    } else {
                        $result['status'] = '500';
                        $result['ok'] = 'false';
                        $result['statusText'] = 'Unsuccessful';
                    }   
                }
                
            }

            return $result;
        }

        public function save_pm_dtr($id, $time_logged, $minutes, $office, $record) {
            $today = date('Y-m-d', strtotime($time_logged));

            $this->db->select('*');
            $this->db->from('logs');
            $this->db->where('idno', $id);
            $this->db->where('date(date_log)', $today);
            $this->db->where('office', 'DTR');
            $sql = $this->db->get();

            $row = $sql->row(); //return row only

            if ($sql->num_rows() <=0) {
                $data = array(
                    'idno' => strtoupper($id),
                    'office' => 'DTR', //strtoupper($office),
                    'timein_pm' => $time_logged
                );

                if ($this->db->insert('logs', $data)) {
                    $result['status'] = '200';
                    $result['ok'] = 'true';
                    $result['statusText'] = 'Successful';
                    $result['data'] = $record;
                } else {
                    $result['status'] = '500';
                    $result['ok'] = 'false';
                    $result['statusText'] = 'Unsuccessful';
                }  
            } else {
                if (($row->timeout_am != null) && ($row->timein_pm == null)) {
                    $this->db->set('timein_pm', $time_logged);
                    $this->db->where('idno', $id);
                    $this->db->where('date(date_log)', $today);
                    $this->db->where('office', 'DTR');
                } else {
                    $this->db->set('timeout_pm', $time_logged);
                    $this->db->where('idno', $id);
                    $this->db->where('date(date_log)', $today);
                    $this->db->where('office', 'DTR');
                }
                
                if ($this->db->update('logs')) {
                    $result['status'] = '200';
                    $result['ok'] = 'true';
                    $result['statusText'] = 'Successful';
                    $result['data'] = $record;
                } else {
                    $result['status'] = '500';
                    $result['ok'] = 'false';
                    $result['statusText'] = 'Unsuccessful';
                }             
            }

           

            return $result;
        }

        public function save_tracing($id, $time_logged, $office, $record) {


            $data = array(
                'idno' => strtoupper($id),
                'office' => strtoupper($office),
                'time_logged' => explode(' ', $time_logged)[1]
            );

            if ($this->db->insert('tracer_logs', $data)) {
                $result['status'] = '200';
                $result['ok'] = 'true';
                $result['statusText'] = 'Successful';
                $result['data'] = $record;
            } else {
                $result['status'] = '500';
                $result['ok'] = 'false';
                $result['statusText'] = 'Unsuccessful';
            }

            return $result;
        }

        // public function save_scanned_qr() {
        //     $log = json_decode($this->input->raw_input_stream, true);
        //     $format = "%Y-%m-%d %H:%i:%s";
        //     $datestring = 'Y-m-d';

        //     $time_logged = ($log['time_logged'] !== '') ?  Date(Date($datestring) . ' ' . $log['time_logged']) : NULL;

        //     $checkMinunte = mdate("%i");
        //     $checkTime = mdate("%H");

        //     $minuteTime = ($checkTime * 60) + $checkMinunte;

        //     if ($this->check_id($log['id']) == null) {
        //         $result['status'] = '';
        //         $result['ok'] = 'false';
        //         $result['statusText'] = 0;

        //         return $result;
        //     }

        //     if ($log['office'] === 'DTR') {
        //         if ($this->check_id($log['id'])->emptype == 'STUDENT') {
        //             $result['status'] = 'not allowed';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = '1';
        //         } else {
        //             if ($checkTime < 780) { //780 == 1pm
        //                 return $this->save_am_log($log, $time_logged, $minuteTime);
        //             } else {
        //                 return $this->save_pm_log($log, $time_logged);
        //             }
        //         }
        //     } else {
        //         $data = array(
        //             'idno' => strtoupper($log['id']),
        //             'office' => strtoupper($log['office']),
        //             'timein_am' => $time_logged
        //         );

        //         if ($this->db->insert('logs', $data)) {
        //             $result['status'] = '200';
        //             $result['ok'] = 'true';
        //             $result['statusText'] = 'Successful';
        //         } else {
        //             $result['status'] = '500';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = 'Unsuccessful';
        //         }
        //     }

        //     return $result;
            
        // }

        // public function save_am_log($data, $time_logged, $minuteTime) {
        //     $idno  = $data['id'];
        //     $today = date('Y-m-d');

        //     $this->db->select('*');
        //     $this->db->from('logs');
        //     $this->db->where('idno', $idno);
        //     $this->db->where('date(date_log)', $today);
        //     $this->db->where('office', $data['office']);
        //     $sql = $this->db->get();
            
        //     //$result = $sql->row();

        //     if ($sql->num_rows() <= 0) {
        //         if ($minuteTime > 720) { //720 == 12pm
        //             $data = array(
        //                 'idno' => strtoupper($data['id']),
        //                 'office' => strtoupper($data['office']),
        //                 'timein_pm' => $time_logged
        //             );
        //         } else {
        //             $data = array(
        //                 'idno' => strtoupper($data['id']),
        //                 'office' => strtoupper($data['office']),
        //                 'timein_am' => $time_logged
        //             );
        //         }
                
                
        //         if ($this->db->insert('logs', $data)) {
        //             $result['status'] = '200';
        //             $result['ok'] = 'true';
        //             $result['statusText'] = 'Successful';
        //         } else {
        //             $result['status'] = '500';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = 'Unsuccessful';
        //         }               
        //     } else {
        //         if ($minuteTime < 780) { //780 == 1pm
        //             $this->db->set('timeout_am', $time_logged);
        //             $this->db->where('idno', $idno);
        //             $this->db->where('date(date_log)', $today);
        //             $this->db->where('office', $data['office']);
        //         } else {
        //             $this->db->set('timeout_pm', $time_logged);
        //             $this->db->where('idno', $idno);
        //             $this->db->where('date(date_log)', $today);
        //             $this->db->where('office', $data['office']);
        //         }
                
                
        //         if ($this->db->update('logs')) {
        //             $result['status'] = '200';
        //             $result['ok'] = 'true';
        //             $result['statusText'] = 'Successful';
        //         } else {
        //             $result['status'] = '500';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = 'Unsuccessful';
        //         }             
        //     }

        //     return $result;
        // }

        // public function save_pm_log($data, $time_logged) {
        //     $idno  = $data['id'];
        //     $today = date('Y-m-d');

        //     $this->db->select('*');
        //     $this->db->from('logs');
        //     $this->db->where('idno', $idno);
        //     $this->db->where('date(date_log)', $today);
        //     $this->db->where('office', $data['office']);
        //     $sql = $this->db->get();

        //     $query = $sql->row();
        //     if ($sql->num_rows() <= 0) {
        //         $data = array(
        //             'idno' => strtoupper($data['id']),
        //             'office' => strtoupper($data['office']),
        //             'timein_pm' => $time_logged
        //         );

        //         if ($this->db->insert('logs', $data)) {
        //             $result['status'] = '200';
        //             $result['ok'] = 'true';
        //             $result['statusText'] = 'Successful';
        //         } else {
        //             $result['status'] = '500';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = 'Unsuccessful';
        //         }               
        //     } else {

        //         if (($query->timeout_am != null) && ($query->timein_pm == null)) {
        //             $this->db->set('timein_pm', $time_logged);
        //             $this->db->where('idno', $idno);
        //             $this->db->where('date(date_log)', $today);
        //             $this->db->where('office', $data['office']);
        //         } else {
        //             $this->db->set('timeout_pm', $time_logged);
        //             $this->db->where('idno', $idno);
        //             $this->db->where('date(date_log)', $today);
        //             $this->db->where('office', $data['office']);
        //         }
                
        //         if ($this->db->update('logs')) {
        //             $result['status'] = '200';
        //             $result['ok'] = 'true';
        //             $result['statusText'] = 'Successful';
        //         } else {
        //             $result['status'] = '500';
        //             $result['ok'] = 'false';
        //             $result['statusText'] = 'Unsuccessful';
        //         }             
        //     }

        //     return $result;
        // }
        

    }

/* End of file Scanner_mod.php */

?>
