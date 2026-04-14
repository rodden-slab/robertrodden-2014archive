<%@LANGUAGE="VBSCRIPT" CODEPAGE="1252"%>
<html>
<link rel="STYLESHEET" type="text/css" href="style.css">
<script language="JavaScript" type="text/JavaScript">
<!--



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}
//-->
</script>
<head>
<title>Typical Day 1</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<% 
Dim adoCon            'Holds the Database Connection Object
Dim rsUpdateEntry   'Holds the recordset for the record to be updated
Dim strSQL             'Holds the SQL query to query the database

Set adoCon = Server.CreateObject("ADODB.Connection")

'Set an active connection to the Connection object using a DSN-less connection
adoCon.Open "DRIVER={Microsoft Access Driver (*.mdb)}; DBQ=" & Server.MapPath("/Events/FGM2006/SCOT/QATQ.mdb")

'Create an ADO recordset object
Set rsUpdateEntry = Server.CreateObject("ADODB.Recordset")

'Initialise the strSQL variable with an SQL statement to query the database
strSQL = "SELECT Data.* FROM Data WHERE ID='" & session("Login") &"'"

'Set the cursor type we are using so we can navigate through the recordset
rsUpdateEntry.CursorType = 2

'Set the lock type so that the record is locked by ADO when it is updated
rsUpdateEntry.LockType = 3

'Open the recordset with the SQL query
rsUpdateEntry.Open strSQL, adoCon

'Update the record in the recordset

rsUpdateEntry.Fields("MITMENT1") = Request.Form("C51")
rsUpdateEntry.Fields("MITMENT2") = Request.Form("C52")
rsUpdateEntry.Fields("MITMENT3") = Request.Form("C53")
rsUpdateEntry.Fields("MITMENT4") = Request.Form("C54")
rsUpdateEntry.Fields("MITMENT5") = Request.Form("C55")
rsUpdateEntry.Fields("MITMENT6") = Request.Form("C56")
rsUpdateEntry.Fields("MITMENT7") = Request.Form("C57")
rsUpdateEntry.Fields("MITMENT8") = Request.Form("C58")

'Write the updated recordset to the database
rsUpdateEntry.Update

'Reset server objects
rsUpdateEntry.Close
Set rsUpdateEntry = Nothing
Set adoCon = Nothing


%>
</head>

<body>
<!-- ImageReady Slices (Untitled-1) -->
<form method="post" action="typicalday2.asp" onSubmit="POST">
  <table width="700" border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
      <td background="images/scot1.gif"><table width="700" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
        <tr>
          <td rowspan="2" align="left" valign="top"><img src="images/QATQ_01.gif" width="95" height="110" alt=""></td>
          <td height="35" align="left" valign="top"><img src="images/QATQ_02.gif" width="315" height="35" alt=""></td>
          <td align="left" valign="top"><img src="images/QATQ_03.gif" width="290" height="35" alt=""></td>
        </tr>
        <tr>
          <td colspan="2" align="left" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="8">
            <tr>
              <td><span class="style1">Instructions: Please read the following typical day scenarios and respond to the accompanying statements. The statements require that you rate your level of agreement or disagreement. Please circle the one response you feel best represents your opinion. <br>
                        <br>
                Strongly Agree (SA) Agree (A) Neutral (N) Disagree (D) Strongly Disagree (SD) </span></td>
            </tr>
          </table></td>
        </tr>
      </table>
          <table width="700" border="0" align="center" cellpadding="2" cellspacing="0">
            <tr>
              <td><table width="100%" border="0" cellspacing="0" cellpadding="2">
                  <tr>
                    <td>&nbsp;</td>
                  </tr>
                  <tr>
                    <td class="style1">Tom, the head ATC, develops a rehabilitation plan for Sally. They follow the program for two days. On the third day, Tom is at a conference and his assistant ATC Mike directs Sally's rehabilitation. He adjusts her program and states, &quot;Your previous goals and exercises were inappropriately developed by Tom.&quot; Mike puts Sally on an entirely new program.</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SA</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">A</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">N</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">D</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SD</div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">1) I feel Mike made a quality decision.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V1" type="radio" value="5">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V1" type="radio" value="4">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V1" type="radio" value="3">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V1" type="radio" value="2">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V1" type="radio" value="1">
                          </div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">2) I would let Mike treat a loved one.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V2" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V2" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V2" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V2" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V2" type="radio" value="1">
                          </span></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">3) I feel the context of this scenario is  important.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V3" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V3" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V3" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V3" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V3" type="radio" value="1">
                          </span></div></td>
                        </tr>
                      </table>
                        <p>&nbsp;</p></td>
                  </tr>
                  <tr>
                    <td class="style1">The athletic director, Ben, is mad at Patricia, the assistant ATC, because she failed to cover a game. On the previous day, Ben had informed the head ATC, Dan, about the schedule change. Dan failed to leave a note or confirm this change with Patricia, causing her to miss the game.</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SA</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">A</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">N</div></td>
                          <td width="50" valign="middle" class="style8 style8 style8"><div align="center">D</div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8 style8 style8"><div align="center">SD</div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">4) I feel Dan performed in a quality manner.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V4" type="radio" value="5">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V4" type="radio" value="4">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V4" type="radio" value="3">
                          </div></td>
                          <td width="50" valign="middle" class="style8"><div align="center">
                              <input name="V4" type="radio" value="2">
                          </div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style8"><div align="center">
                              <input name="V4" type="radio" value="1">
                          </div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">5) I would let Dan treat a loved one.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V5" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V5" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V5" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V5" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V5" type="radio" value="1">
                          </span></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">&nbsp;</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"></div></td>
                        </tr>
                        <tr>
                          <td width="300" valign="middle" class="style1">6) I feel the context of this scenario is  important.</td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V6" type="radio" value="5">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V6" type="radio" value="4">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V6" type="radio" value="3">
                          </span></div></td>
                          <td width="50" valign="middle" class="style1"><div align="center"><span class="style8">
                              <input name="V6" type="radio" value="2">
                          </span></div></td>
                          <td width="50" valign="middle" bgcolor="#EAF1FF" class="style1"><div align="center"><span class="style8">
                              <input name="V6" type="radio" value="1">
                          </span></div></td>
                        </tr>
                      </table>
                        <p>&nbsp;</p></td>
                  </tr>
              </table></td>
            </tr>
            <tr>
              <td><div align="center">
                  <input name="submit" type="submit" id="submit" value="Next">
                </div>
                  <br></td>
            </tr>
            <tr>
              <td><table width="500" border="0" align="right" cellpadding="0" cellspacing="0">
                  <tr>
                    <td><div align="right">Progress:<img src="images/spacer.gif" width="10" height="4"> </div></td>
                    <td width="200"><table width="200" border="0" align="center" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                        </tr>
                    </table></td>
                    <td width="25">&nbsp;</td>
                  </tr>
              </table></td>
            </tr>
        </table></td>
    </tr>
  </table>
</form>
<!-- End ImageReady Slices -->

</body>
</html>
